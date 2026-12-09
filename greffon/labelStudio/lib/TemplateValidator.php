<?php
/* ----------------------------------------------------------------------
 * labelstudio, greffon CollectiveAccess Providence
 * Copyright (C) 2026 IdéesCulture
 *
 * Ce programme est un logiciel libre : vous pouvez le redistribuer et/ou le
 * modifier selon les termes de la licence publique générale GNU publiée par la
 * Free Software Foundation, version 3 de la licence. Il est distribué dans
 * l'espoir d'être utile, mais sans aucune garantie. Voir le fichier LICENSE ou
 * <https://www.gnu.org/licenses/gpl-3.0.html>.
 * ----------------------------------------------------------------------
 */
declare(strict_types=1);

namespace LabelStudio;

/**
 * Validation des modèles contre modele.schema.json (CONTRAT.md § d), avec
 * opis/json-schema 1.x fourni par Providence, puis contrôles de cohérence
 * (sources, images, tailles). La copie livrée du schéma (schemas/) ne
 * diffère de L0 que par la ligne $schema (draft-07), comme le prévoit § k.
 */
final class TemplateValidator
{
	public const MAX_TEMPLATE_BYTES = 5242880;
	public const MAX_IMAGE_BYTES = 204800;
	public const MAX_ERRORS = 20;

	private static ?\Opis\JsonSchema\ISchema $schema = null;

	private static function schema(): \Opis\JsonSchema\ISchema
	{
		if (self::$schema === null) {
			self::$schema = \Opis\JsonSchema\Schema::fromJsonString((string)file_get_contents(Plugin::path('schemas/modele.schema.json')));
		}
		return self::$schema;
	}

	/**
	 * Montée de version 1 -> 2 (§ d.1). Rend le modèle inchangé s'il porte
	 * déjà schemaVersion. Travaille sur la forme objet (stdClass).
	 */
	public static function upgrade(\stdClass $tpl): \stdClass
	{
		if (isset($tpl->schemaVersion)) {
			return $tpl;
		}
		unset($tpl->id, $tpl->version);
		$map = ['national' => 'global', 'region' => 'group', 'personal' => 'user', 'file' => 'user'];
		$scope = isset($tpl->scope) && is_string($tpl->scope) ? $tpl->scope : 'user';
		$tpl->scope = $map[$scope] ?? (in_array($scope, ['user', 'group', 'global'], true) ? $scope : 'user');
		$tpl->schemaVersion = 2;
		if (!isset($tpl->table)) {
			$tpl->table = '';
		}
		if (!isset($tpl->types)) {
			$tpl->types = [];
		}
		if (!isset($tpl->fields)) {
			$tpl->fields = new \stdClass();
		}
		if (!isset($tpl->images)) {
			$tpl->images = [];
		}
		return $tpl;
	}

	/**
	 * Valide un modèle (forme objet, telle que décodée du JSON reçu).
	 * @return list<array{path: string, message: string}>
	 */
	public static function validate(mixed $tpl, string $base = '/template'): array
	{
		if (!$tpl instanceof \stdClass) {
			return [['path' => $base, 'message' => 'Objet JSON attendu.']];
		}
		$raw = json_encode($tpl, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
		if (!is_string($raw)) {
			return [['path' => $base, 'message' => 'Modèle illisible.']];
		}
		if (strlen($raw) > self::MAX_TEMPLATE_BYTES) {
			return [['path' => $base, 'message' => 'Modèle de plus de 5 Mo.', 'tooLarge' => true]];
		}
		$errors = [];
		$validator = new \Opis\JsonSchema\Validator();
		$result = $validator->schemaValidation($tpl, self::schema(), self::MAX_ERRORS);
		if (!$result->isValid()) {
			foreach ($result->getErrors() as $e) {
				$errors[] = self::describe($e, $base);
			}
			return $errors;
		}
		// cohérence (§ e.8 : source sans champ, image absente, table inconnue)
		$fields = (array)$tpl->fields;
		$imageIds = [];
		foreach ((array)$tpl->images as $i => $img) {
			$imageIds[(string)$img->id] = true;
			$bin = base64_decode(substr((string)$img->src, strlen('data:image/jpeg;base64,')), true);
			if ($bin === false) {
				$errors[] = ['path' => $base . '/images/' . $i . '/src', 'message' => 'Image illisible (base64).'];
			} elseif (strlen($bin) > self::MAX_IMAGE_BYTES) {
				$errors[] = ['path' => $base . '/images/' . $i . '/src', 'message' => 'Image de plus de 200 Ko.', 'tooLarge' => true];
			} elseif (strncmp($bin, "\xFF\xD8\xFF", 3) !== 0) {
				$errors[] = ['path' => $base . '/images/' . $i . '/src', 'message' => 'Image non JPEG.'];
			}
		}
		foreach ((array)$tpl->elements as $i => $el) {
			$src = $el->source ?? null;
			if (is_string($src) && !in_array($src, ['free', 'today', 'input'], true) && !array_key_exists($src, $fields)) {
				$errors[] = ['path' => $base . '/elements/' . $i . '/source', 'message' => 'Source « ' . $src . ' » absente de fields.'];
			}
			if (($el->type ?? '') === 'image' && !isset($imageIds[(string)($el->imageId ?? '')])) {
				$errors[] = ['path' => $base . '/elements/' . $i . '/imageId', 'message' => 'Image absente de images.'];
			}
		}
		foreach ($fields as $key => $def) {
			if (in_array((string)$key, ['free', 'today', 'input'], true)) {
				$errors[] = ['path' => $base . '/fields/' . $key, 'message' => 'Mot réservé.'];
				continue;
			}
			if (($def->kind ?? '') === 'bundle') {
				if ((string)$key !== (string)$def->bundle) {
					$errors[] = ['path' => $base . '/fields/' . $key, 'message' => 'La clé d\'un champ bundle est son chemin.'];
				}
				if (strpos((string)$def->bundle, (string)$tpl->table . '.') !== 0) {
					$errors[] = ['path' => $base . '/fields/' . $key . '/bundle', 'message' => 'Le chemin doit commencer par la table du modèle.'];
				}
			} elseif (strpos((string)$key, 't_') !== 0) {
				$errors[] = ['path' => $base . '/fields/' . $key, 'message' => 'La clé d\'un gabarit commence par t_.'];
			}
		}
		if (!FieldCatalog::isKnownTable((string)$tpl->table)) {
			$errors[] = ['path' => $base . '/table', 'message' => 'Table absente de cette installation.'];
		} else {
			foreach ((array)$tpl->types as $i => $code) {
				if (FieldCatalog::typeIdForCode((string)$tpl->table, (string)$code) === null) {
					$errors[] = ['path' => $base . '/types/' . $i, 'message' => 'Type « ' . $code . ' » inconnu pour ' . $tpl->table . '.'];
				}
			}
		}
		return $errors;
	}

	/**
	 * Valide une définition de champ (FieldDef) donnée sous forme de tableau.
	 * @return list<array{path: string, message: string}>
	 */
	public static function validateFieldDef(array $def, string $base): array
	{
		$obj = json_decode((string)json_encode($def, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
		if (isset($def['options']) && is_array($def['options']) && !$def['options'] && $obj instanceof \stdClass) {
			$obj->options = new \stdClass();
		}
		static $wrapper = null;
		if ($wrapper === null) {
			$full = json_decode((string)file_get_contents(Plugin::path('schemas/modele.schema.json')));
			$w = new \stdClass();
			$w->{'$schema'} = 'http://json-schema.org/draft-07/schema#';
			$w->{'$defs'} = $full->{'$defs'};
			$w->{'$ref'} = '#/$defs/field';
			$wrapper = new \Opis\JsonSchema\Schema($w);
		}
		$validator = new \Opis\JsonSchema\Validator();
		$result = $validator->schemaValidation($obj, $wrapper, self::MAX_ERRORS);
		$errors = [];
		foreach ($result->getErrors() as $e) {
			$errors[] = self::describe($e, $base);
		}
		return $errors;
	}

	/** @return array{path: string, message: string} */
	private static function describe(\Opis\JsonSchema\ValidationError $e, string $base): array
	{
		$deep = $e;
		while ($deep->subErrors()) {
			$deep = $deep->subErrors()[0];
		}
		$path = $base . ($deep->dataPointer() ? '/' . implode('/', array_map('strval', $deep->dataPointer())) : '');
		$args = $deep->keywordArgs();
		$msg = match ($deep->keyword()) {
			'required' => 'Propriété obligatoire absente : ' . ($args['missing'] ?? '?') . '.',
			'type' => 'Type attendu : ' . (is_array($args['expected'] ?? null) ? implode(' ou ', $args['expected']) : (string)($args['expected'] ?? '?')) . '.',
			'enum', 'const' => 'Valeur non permise.',
			'additionalProperties' => 'Propriété non prévue par le schéma.',
			'pattern' => 'Format invalide.',
			'maxLength', 'minLength' => 'Longueur hors limites.',
			'maxItems', 'minItems', 'maxProperties' => 'Nombre d\'éléments hors limites.',
			'minimum', 'maximum', 'exclusiveMinimum', 'exclusiveMaximum' => 'Valeur hors limites.',
			default => 'Non conforme au schéma (' . $deep->keyword() . ').',
		};
		return ['path' => $path, 'message' => $msg];
	}
}
