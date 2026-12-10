<?php
/* ----------------------------------------------------------------------
 * labelstudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture
 *
 * This program is free software: you can redistribute it and/or modify it
 * under the terms of the GNU General Public License as published by the
 * Free Software Foundation, version 3 of the License. It is distributed in
 * the hope that it will be useful, but WITHOUT ANY WARRANTY. See the LICENSE
 * file or <https://www.gnu.org/licenses/gpl-3.0.html>.
 * ----------------------------------------------------------------------
 */
declare(strict_types=1);

namespace LabelStudio;

/**
 * Validation of templates against modele.schema.json (CONTRAT.md § d), with
 * opis/json-schema 1.x shipped with Providence, then consistency checks
 * (sources, images, sizes). The shipped copy of the schema (schemas/) only
 * differs from L0 by the $schema line (draft-07), as § k provides.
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
	 * Upgrade from version 1 to 2 (§ d.1). Returns the template unchanged if it
	 * already carries schemaVersion. Works on the object form (stdClass).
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
	 * Validates a template (object form, as decoded from the JSON received).
	 * @return list<array{path: string, message: string}>
	 */
	public static function validate(mixed $tpl, string $base = '/template'): array
	{
		if (!$tpl instanceof \stdClass) {
			return [['path' => $base, 'message' => I18n::t('template.error.json_object_expected')]];
		}
		$raw = json_encode($tpl, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
		if (!is_string($raw)) {
			return [['path' => $base, 'message' => I18n::t('template.error.unreadable')]];
		}
		if (strlen($raw) > self::MAX_TEMPLATE_BYTES) {
			return [['path' => $base, 'message' => I18n::t('template.error.too_large'), 'tooLarge' => true]];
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
		// consistency (§ e.8: source without a field, missing image, unknown table)
		$fields = (array)$tpl->fields;
		$imageIds = [];
		foreach ((array)$tpl->images as $i => $img) {
			$imageIds[(string)$img->id] = true;
			$bin = base64_decode(substr((string)$img->src, strlen('data:image/jpeg;base64,')), true);
			if ($bin === false) {
				$errors[] = ['path' => $base . '/images/' . $i . '/src', 'message' => I18n::t('template.error.image_unreadable')];
			} elseif (strlen($bin) > self::MAX_IMAGE_BYTES) {
				$errors[] = ['path' => $base . '/images/' . $i . '/src', 'message' => I18n::t('template.error.image_too_large'), 'tooLarge' => true];
			} elseif (strncmp($bin, "\xFF\xD8\xFF", 3) !== 0) {
				$errors[] = ['path' => $base . '/images/' . $i . '/src', 'message' => I18n::t('template.error.image_not_jpeg')];
			}
		}
		foreach ((array)$tpl->elements as $i => $el) {
			$src = $el->source ?? null;
			if (is_string($src) && !in_array($src, ['free', 'today', 'input'], true) && !array_key_exists($src, $fields)) {
				$errors[] = ['path' => $base . '/elements/' . $i . '/source', 'message' => I18n::t('template.error.source_missing', ['source' => $src])];
			}
			if (($el->type ?? '') === 'image' && !isset($imageIds[(string)($el->imageId ?? '')])) {
				$errors[] = ['path' => $base . '/elements/' . $i . '/imageId', 'message' => I18n::t('template.error.image_missing')];
			}
		}
		foreach ($fields as $key => $def) {
			if (in_array((string)$key, ['free', 'today', 'input'], true)) {
				$errors[] = ['path' => $base . '/fields/' . $key, 'message' => I18n::t('template.error.reserved_word')];
				continue;
			}
			if (($def->kind ?? '') === 'bundle') {
				if ((string)$key !== (string)$def->bundle) {
					$errors[] = ['path' => $base . '/fields/' . $key, 'message' => I18n::t('catalog.error.bundle_key')];
				}
				if (strpos((string)$def->bundle, (string)$tpl->table . '.') !== 0) {
					$errors[] = ['path' => $base . '/fields/' . $key . '/bundle', 'message' => I18n::t('template.error.bundle_path_table')];
				}
			} elseif (strpos((string)$key, 't_') !== 0) {
				$errors[] = ['path' => $base . '/fields/' . $key, 'message' => I18n::t('catalog.error.template_key')];
			}
		}
		if (!FieldCatalog::isKnownTable((string)$tpl->table)) {
			$errors[] = ['path' => $base . '/table', 'message' => I18n::t('template.error.table_missing')];
		} else {
			foreach ((array)$tpl->types as $i => $code) {
				if (FieldCatalog::typeIdForCode((string)$tpl->table, (string)$code) === null) {
					$errors[] = ['path' => $base . '/types/' . $i, 'message' => I18n::t('template.error.unknown_type', ['code' => (string)$code, 'table' => (string)$tpl->table])];
				}
			}
		}
		return $errors;
	}

	/**
	 * Validates a field definition (FieldDef) given as an array.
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
			'required' => I18n::t('template.schema.required', ['name' => (string)($args['missing'] ?? '?')]),
			'type' => I18n::t('template.schema.type', ['expected' => is_array($args['expected'] ?? null) ? implode(I18n::t('template.schema.type_or'), $args['expected']) : (string)($args['expected'] ?? '?')]),
			'enum', 'const' => I18n::t('template.schema.enum'),
			'additionalProperties' => I18n::t('template.schema.additional'),
			'pattern' => I18n::t('template.schema.pattern'),
			'maxLength', 'minLength' => I18n::t('template.schema.length'),
			'maxItems', 'minItems', 'maxProperties' => I18n::t('template.schema.items'),
			'minimum', 'maximum', 'exclusiveMinimum', 'exclusiveMaximum' => I18n::t('template.schema.range'),
			default => I18n::t('template.schema.other', ['keyword' => (string)$deep->keyword()]),
		};
		return ['path' => $path, 'message' => $msg];
	}
}
