-- labelstudio, CollectiveAccess Providence plugin
-- Copyright (C) 2026 IdéesCulture
--
-- This program is free software: you can redistribute it and/or modify it
-- under the terms of the GNU General Public License as published by the
-- Free Software Foundation, version 3 of the License. It is distributed in
-- the hope that it will be useful, but WITHOUT ANY WARRANTY. See the LICENSE
-- file or <https://www.gnu.org/licenses/gpl-3.0.html>.
--
-- PERMANENT DELETION of the plugin tables (templates, settings, jobs).
-- Manual and irreversible operation, NEVER run by the plugin (CONTRAT.md § b.6).
-- Back up the database before running it.
DROP TABLE IF EXISTS labelstudio_jobs;
DROP TABLE IF EXISTS labelstudio_selections;
DROP TABLE IF EXISTS labelstudio_settings;
DROP TABLE IF EXISTS labelstudio_fields;
DROP TABLE IF EXISTS labelstudio_templates;
DROP TABLE IF EXISTS labelstudio_schema;
