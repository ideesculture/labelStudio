-- labelStudio, CollectiveAccess Providence plugin
-- Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
--
-- PERMANENT DELETION of the plugin tables (templates, settings, jobs).
-- Run by hand only, after a database backup. The plugin never runs it.
DROP TABLE IF EXISTS labelstudio_jobs;
DROP TABLE IF EXISTS labelstudio_selections;
DROP TABLE IF EXISTS labelstudio_settings;
DROP TABLE IF EXISTS labelstudio_fields;
DROP TABLE IF EXISTS labelstudio_templates;
DROP TABLE IF EXISTS labelstudio_schema;
