#!/usr/bin/env bash
# Compile-checks the Android Java code against small stand-ins for the Android classes (no Android SDK needed).
# It finds typos and type mistakes; it can NOT prove the code matches the real Android APIs - the real build (GitHub or Android Studio) does that.
set -e
cd "$(dirname "$0")/.."
OUT=$(mktemp -d)
java -m jdk.compiler/com.sun.tools.javac.Main -Xlint:all,-serial,-deprecation -d "$OUT" $(find tools/android_stubs -name '*.java') $(find android/app/src/main/java -name '*.java')
echo "Android Java compiled against the stand-ins: OK"
