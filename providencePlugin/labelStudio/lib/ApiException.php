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
 * Business exception of the API: error code of the contract (§ e.8),
 * message, details.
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
