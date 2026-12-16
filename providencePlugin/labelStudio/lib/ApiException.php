<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */
declare(strict_types=1);

namespace LabelStudio;

/** Error returned to the client, with its API code. */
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
