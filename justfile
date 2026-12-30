plugin := "plugins/kol-workspace"

default:
    @just --list

# Install locked plugin dependencies
setup:
    npm --prefix {{plugin}} ci

# Run plugin regression tests
test:
    npm --prefix {{plugin}} test

# Type-check and bundle the plugin
build:
    npm --prefix {{plugin}} run build

# Create separate installable ZIPs without publishing
package: package-theme package-plugin

# Package the theme without Node.js
package-theme:
    mkdir -p dist
    bsdtar -acf dist/Kol.zip -s ",^LICENSE$,Kol/LICENSE," LICENSE -C themes Kol/manifest.json Kol/theme.css

# Test, build and package the desktop plugin
package-plugin: test build
    mkdir -p dist
    bsdtar -acf dist/kol-workspace.zip -s ",^LICENSE$,kol-workspace/LICENSE," LICENSE -C plugins kol-workspace/manifest.json kol-workspace/main.js kol-workspace/styles.css
