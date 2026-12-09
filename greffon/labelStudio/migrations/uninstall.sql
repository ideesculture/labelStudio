-- labelstudio, greffon CollectiveAccess Providence
-- Copyright (C) 2026 IdéesCulture
--
-- Ce programme est un logiciel libre : vous pouvez le redistribuer et/ou le
-- modifier selon les termes de la licence publique générale GNU publiée par la
-- Free Software Foundation, version 3 de la licence. Il est distribué dans
-- l'espoir d'être utile, mais sans aucune garantie. Voir le fichier LICENSE ou
-- <https://www.gnu.org/licenses/gpl-3.0.html>.
--
-- SUPPRESSION DÉFINITIVE des tables du greffon (modèles, réglages, travaux).
-- Opération manuelle et irréversible, JAMAIS lancée par le greffon (CONTRAT.md § b.6).
-- Faire une sauvegarde de la base avant de l'exécuter.
DROP TABLE IF EXISTS labelstudio_jobs;
DROP TABLE IF EXISTS labelstudio_selections;
DROP TABLE IF EXISTS labelstudio_settings;
DROP TABLE IF EXISTS labelstudio_fields;
DROP TABLE IF EXISTS labelstudio_templates;
DROP TABLE IF EXISTS labelstudio_schema;
