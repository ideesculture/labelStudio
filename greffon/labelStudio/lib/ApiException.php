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
 * Exception métier de l'API : code d'erreur du contrat (§ e.8), message,
 * détails.
 */
final class ApiException extends \RuntimeException
{
	/** @param array<string, mixed>|null $details */
	public function __construct(public readonly string $apiCode, ?string $message = null, public readonly ?array $details = null)
	{
		parent::__construct($message ?? $apiCode);
	}

	public function apiMessage(): ?string
	{
		return $this->getMessage() !== $this->apiCode ? $this->getMessage() : null;
	}
}
