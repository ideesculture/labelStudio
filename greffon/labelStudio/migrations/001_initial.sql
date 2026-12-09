-- labelstudio, greffon CollectiveAccess Providence
-- Copyright (C) 2026 IdéesCulture
--
-- Ce programme est un logiciel libre : vous pouvez le redistribuer et/ou le
-- modifier selon les termes de la licence publique générale GNU publiée par la
-- Free Software Foundation, version 3 de la licence. Il est distribué dans
-- l'espoir d'être utile, mais sans aucune garantie. Voir le fichier LICENSE ou
-- <https://www.gnu.org/licenses/gpl-3.0.html>.
--
-- Migration 001 : création des tables du greffon (version de schéma 1).
-- Emplacement dans le greffon : app/plugins/labelStudio/migrations/001_initial.sql
--
-- Règles d'écriture des migrations SQL (lues par lib/Schema.php) :
--  * une instruction par bloc, terminée par un point-virgule en fin de ligne,
--  * aucun point-virgule dans les commentaires ni dans les chaînes,
--  * commentaires sur des lignes entières commençant par deux tirets,
--  * CREATE TABLE IF NOT EXISTS, pour qu'une reprise après échec soit sans effet de bord,
--  * aucune clé étrangère, ni entre ces tables, ni vers les tables de CollectiveAccess,
--  * aucun type JSON (MariaDB et MySQL 5.7 diffèrent) : le JSON est stocké en TEXT,
--  * aucune colonne indexée de plus de 191 caractères (utf8mb4, anciens formats de ligne),
--  * horodatages en secondes Unix (INT UNSIGNED), comme dans CollectiveAccess.
-- La ligne de version (labelstudio_schema) est écrite par Schema.php après succès,
-- pas par ce fichier.

-- Versions de schéma appliquées, une ligne par migration réussie.
CREATE TABLE IF NOT EXISTS labelstudio_schema (
  version         SMALLINT UNSIGNED NOT NULL,
  name            VARCHAR(100)      NOT NULL,
  checksum        CHAR(40)          NOT NULL,
  plugin_version  VARCHAR(20)       NOT NULL,
  applied_on      INT UNSIGNED      NOT NULL,
  applied_by      INT UNSIGNED      NULL,
  PRIMARY KEY (version)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Modèles d'étiquettes. json contient le modèle complet (schemaVersion 2, voir
-- modele.schema.json), les colonnes table_num, type_codes, name, scope et group_id
-- en sont des copies qui servent au filtrage et font foi pour les droits.
CREATE TABLE IF NOT EXISTS labelstudio_templates (
  template_id     INT UNSIGNED      NOT NULL AUTO_INCREMENT,
  table_num       SMALLINT UNSIGNED NOT NULL,
  type_codes      VARCHAR(2000)     NOT NULL DEFAULT '[]',
  name            VARCHAR(255)      NOT NULL,
  description     TEXT              NULL,
  scope           ENUM('user','group','global') NOT NULL DEFAULT 'user',
  user_id         INT UNSIGNED      NOT NULL,
  group_id        INT UNSIGNED      NULL,
  json            MEDIUMTEXT        NOT NULL,
  json_version    SMALLINT UNSIGNED NOT NULL DEFAULT 2,
  preview         MEDIUMTEXT        NULL,
  revision        INT UNSIGNED      NOT NULL DEFAULT 1,
  origin_kind     VARCHAR(20)       NULL,
  origin_key      VARCHAR(191)      NULL,
  created_on      INT UNSIGNED      NOT NULL,
  created_by      INT UNSIGNED      NOT NULL,
  updated_on      INT UNSIGNED      NOT NULL,
  updated_by      INT UNSIGNED      NOT NULL,
  deleted         TINYINT UNSIGNED  NOT NULL DEFAULT 0,
  deleted_on      INT UNSIGNED      NULL,
  deleted_by      INT UNSIGNED      NULL,
  PRIMARY KEY (template_id),
  KEY i_table (table_num, deleted),
  KEY i_scope (scope, group_id, deleted),
  KEY i_user (user_id, deleted),
  UNIQUE KEY u_origin (origin_kind, origin_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Écarts au catalogue de champs par défaut, par table et par type.
-- type_code vide : réglage valable pour tous les types de la table.
-- definition NULL : réglage (activation, libellé, rang) d'un champ du catalogue par défaut,
-- definition non NULL (is_custom = 1) : champ ajouté par la configuration (gabarit, fiche liée).
CREATE TABLE IF NOT EXISTS labelstudio_fields (
  field_id        INT UNSIGNED      NOT NULL AUTO_INCREMENT,
  table_num       SMALLINT UNSIGNED NOT NULL,
  type_code       VARCHAR(100)      NOT NULL DEFAULT '',
  field_key       VARCHAR(150)      NOT NULL,
  enabled         TINYINT UNSIGNED  NOT NULL DEFAULT 1,
  label           VARCHAR(255)      NULL,
  group_label     VARCHAR(100)      NULL,
  field_rank      SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  is_custom       TINYINT UNSIGNED  NOT NULL DEFAULT 0,
  definition      TEXT              NULL,
  updated_on      INT UNSIGNED      NOT NULL,
  updated_by      INT UNSIGNED      NOT NULL,
  PRIMARY KEY (field_id),
  UNIQUE KEY u_field (table_num, type_code, field_key),
  KEY i_table (table_num, enabled)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Réglages du greffon, valeur encodée en JSON. Table vide : valeurs par défaut du code.
CREATE TABLE IF NOT EXISTS labelstudio_settings (
  setting_key     VARCHAR(100)      NOT NULL,
  value           TEXT              NOT NULL,
  updated_on      INT UNSIGNED      NOT NULL,
  updated_by      INT UNSIGNED      NOT NULL,
  PRIMARY KEY (setting_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sélections figées au lancement (fiche, fiches cochées, ensemble, dernière recherche).
-- Purgées après 24 heures (réglage selection_retention_hours).
CREATE TABLE IF NOT EXISTS labelstudio_selections (
  sel_key         CHAR(32)          NOT NULL,
  user_id         INT UNSIGNED      NOT NULL,
  table_num       SMALLINT UNSIGNED NOT NULL,
  kind            ENUM('record','ids','set','find') NOT NULL,
  set_id          INT UNSIGNED      NULL,
  find_type       VARCHAR(100)      NULL,
  title           VARCHAR(255)      NOT NULL DEFAULT '',
  return_url      VARCHAR(1000)     NULL,
  ids             MEDIUMTEXT        NOT NULL,
  id_count        INT UNSIGNED      NOT NULL DEFAULT 0,
  denied_count    INT UNSIGNED      NOT NULL DEFAULT 0,
  created_on      INT UNSIGNED      NOT NULL,
  PRIMARY KEY (sel_key),
  KEY i_user (user_id, created_on),
  KEY i_created (created_on)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Travaux de génération de PDF par wkhtmltopdf (file de tâches propre au greffon).
-- purpose : impression (journalisée) ou aperçu exact de la première page.
-- phase : data (valeurs des fiches) puis render (appel de wkhtmltopdf, dont le
-- numéro de processus est engine_pid, pour l'annulation et la reprise).
-- Le fichier produit est rangé hors du greffon, dans le répertoire temporaire de
-- Providence, et supprimé à expires_on.
CREATE TABLE IF NOT EXISTS labelstudio_jobs (
  job_id          INT UNSIGNED      NOT NULL AUTO_INCREMENT,
  job_key         CHAR(32)          NOT NULL,
  user_id         INT UNSIGNED      NOT NULL,
  template_id     INT UNSIGNED      NULL,
  template_name   VARCHAR(255)      NOT NULL DEFAULT '',
  table_num       SMALLINT UNSIGNED NOT NULL,
  sel_key         CHAR(32)          NULL,
  request         MEDIUMTEXT        NOT NULL,
  purpose         ENUM('print','preview') NOT NULL DEFAULT 'print',
  status          ENUM('queued','running','done','error','cancelled','expired') NOT NULL DEFAULT 'queued',
  phase           ENUM('data','render') NULL,
  progress        TINYINT UNSIGNED  NOT NULL DEFAULT 0,
  labels_total    INT UNSIGNED      NOT NULL DEFAULT 0,
  labels_done     INT UNSIGNED      NOT NULL DEFAULT 0,
  pages           INT UNSIGNED      NOT NULL DEFAULT 0,
  file_name       VARCHAR(255)      NULL,
  file_path       VARCHAR(1000)     NULL,
  file_size       INT UNSIGNED      NULL,
  error_code      VARCHAR(40)       NULL,
  error_message   TEXT              NULL,
  worker_pid      INT UNSIGNED      NULL,
  engine_pid      INT UNSIGNED      NULL,
  engine_version  VARCHAR(40)       NULL,
  heartbeat_on    INT UNSIGNED      NULL,
  created_on      INT UNSIGNED      NOT NULL,
  started_on      INT UNSIGNED      NULL,
  finished_on     INT UNSIGNED      NULL,
  expires_on      INT UNSIGNED      NULL,
  PRIMARY KEY (job_id),
  UNIQUE KEY u_job_key (job_key),
  KEY i_status (status, created_on),
  KEY i_user (user_id, created_on)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
