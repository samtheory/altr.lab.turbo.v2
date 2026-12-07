#!/bin/bash
# Runs after 01-jord-app.sql on empty PGDATA. Creates empty targets for Studio New project.
set -euo pipefail

psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
SELECT 'CREATE DATABASE project_alpha OWNER ${POSTGRES_USER}'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'project_alpha')\gexec
SELECT 'CREATE DATABASE project_beta OWNER ${POSTGRES_USER}'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'project_beta')\gexec
SELECT 'CREATE DATABASE project_demo OWNER ${POSTGRES_USER}'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'project_demo')\gexec
GRANT CONNECT ON DATABASE project_alpha TO jord_app;
GRANT CONNECT ON DATABASE project_beta TO jord_app;
GRANT CONNECT ON DATABASE project_demo TO jord_app;
EOSQL
