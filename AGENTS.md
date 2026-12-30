# Kol for Obsidian

- Keep the [theme](themes/Kol) and [desktop plugin](plugins/kol-workspace) independently usable. Follow the [ownership boundaries](docs/adr/001-independent-components.md).
- Prefer native Obsidian behavior and existing dependencies. Test user-visible regressions.
- Run `just` for workflows. See [development](docs/development.md) for npm commands and release checks.
- Keep the README focused on choosing and installing each project. Put details in [docs](docs/README.md).
- Follow the scoped-commits skill. Keep history linear.
