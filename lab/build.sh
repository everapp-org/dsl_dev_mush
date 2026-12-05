#!/bin/sh
# mush-lab: build one worktree, the same way as the original runs on port 8080 (dev profile).
# Run it inside devbox: devbox run -- ./lab/build.sh
set -e
cd "$(dirname "$0")/../mcms-jhipster-base"
# 1. The React bundle (webpack dev) goes to target/classes/static.
npm run webapp:build
# 2. The Java classes and the resources go to target/classes. The npm step of Maven is skipped.
./mvnw -ntp --batch-mode -Dskip.installnodenpm -Dskip.npm -DskipTests compile
# 3. The runtime classpath of the start script.
./mvnw -ntp --batch-mode -q dependency:build-classpath -Dmdep.includeScope=runtime -Dmdep.outputFile=target/lab-classpath.txt
echo "mush-lab build done: $(pwd)"
