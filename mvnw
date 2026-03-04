#!/bin/sh
# Maven Wrapper – descarga Maven automáticamente si no está instalado.
set -e

PROPS=".mvn/wrapper/maven-wrapper.properties"
JAR=".mvn/wrapper/maven-wrapper.jar"

JAVA_CMD="${JAVA_HOME:+$JAVA_HOME/bin/}java"

if [ ! -f "$JAR" ]; then
  WRAPPER_URL=$(grep "^wrapperUrl=" "$PROPS" | sed 's/wrapperUrl=//')
  echo "Descargando Maven Wrapper..."
  if command -v curl > /dev/null 2>&1; then
    curl -fsSL -o "$JAR" "$WRAPPER_URL"
  elif command -v wget > /dev/null 2>&1; then
    wget -q -O "$JAR" "$WRAPPER_URL"
  else
    echo "ERROR: se requiere curl o wget para descargar el Maven Wrapper." >&2; exit 1
  fi
fi

DIST_URL=$(grep "^distributionUrl=" "$PROPS" | sed 's/distributionUrl=//')
exec "$JAVA_CMD" -jar "$JAR" "$DIST_URL" "$@"
