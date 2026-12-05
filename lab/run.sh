#!/bin/sh
# mush-lab: start one build in the dev profile, as the original on port 8080.
# Usage: lab/run.sh <http-port>
# The H2 TCP server of the dev profile uses <http-port> + 10000.
# Liquibase runs before the start of the web server (a new database needs this).
# The H2 file is ./target/h2db/db/mcms in the mcms-jhipster-base folder of this worktree.
set -e
PORT="${1:?usage: lab/run.sh <http-port>}"
JAVA="${JAVA:-java}"
cd "$(dirname "$0")/../mcms-jhipster-base"
exec "$JAVA" -XX:TieredStopAtLevel=1 -cp "target/classes:$(cat target/lab-classpath.txt)" com.mcms.McmsApp \
  --spring.profiles.active=dev \
  --server.port="$PORT" \
  --application.liquibase.async-start=false \
  --spring.devtools.restart.enabled=false \
  --spring.devtools.livereload.enabled=false \
  --jhipster.mail.base-url="http://127.0.0.1:$PORT"
