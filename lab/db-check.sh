#!/bin/sh
# mush-lab: read-only check of the H2 database of one running build.
# Usage: lab/db-check.sh <http-port>   (the H2 TCP port is <http-port> + 10000)
set -e
PORT="${1:?usage: lab/db-check.sh <http-port>}"
cd "$(dirname "$0")/../mcms-jhipster-base"
H2=$(tr ":" "\n" < target/lab-classpath.txt | grep "/h2-2")
Q=$(mktemp)
printf "SELECT COUNT(*) AS CHANGESETS FROM DATABASECHANGELOG;\nSELECT LOGIN, LANG_KEY, ACTIVATED FROM JHI_USER ORDER BY ID;\n" > "$Q"
java -cp "$H2" org.h2.tools.RunScript -url "jdbc:h2:tcp://localhost:$((PORT + 10000))/$(pwd)/target/h2db/db/mcms" -user mcms -password "" -script "$Q" -showResults
rm -f "$Q"
