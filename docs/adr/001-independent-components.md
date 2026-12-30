# Keep the theme and plugin independent

People can change the appearance of a vault without running code, or keep their preferred theme and add workspace controls.

Kol owns colors, typography, layout and folder artwork. Kol Workspace owns commands, preferences, injected elements and their styles. The plugin can expose a body class for the theme to style, as it does for the flush explorer.

This means the inset preference only affects Kol. Other plugin features must work with Obsidian’s default theme.
