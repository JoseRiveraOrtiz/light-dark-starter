# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A static HTML/CSS/vanilla-JS starter page with a light/dark theme switch. There is no build step, package manager, linter, or test suite. Files are served as-is.

## Running

- VS Code: press F5 ("Launch Chrome" in `.vscode/launch.json`). It opens `index.html` directly from disk via `file`, so no server is needed.
- Or open `index.html` in a browser. If an HTTP URL is needed, start any static server in the repo root (e.g. `npx http-server -p 8080`) and switch the launch config back to `"url"`.

## Theming architecture

The theme system spans three places that must stay in sync:

1. **`css/theme.css`**: the only place colors are defined. `:root` holds light-theme tokens; `[data-theme="dark"]` overrides them. Tokens: `--color-*` for the page, `--switch-*` for the toggle.
2. **Inline script in `index.html` `<head>`**: sets `data-theme` on `<html>` before first paint (from `localStorage['theme']`, else `prefers-color-scheme`) to avoid a flash of the wrong theme. It must stay inline and before the stylesheets.
3. **`js/theme.js`**: loaded at the end of `<body>`. It syncs the switch's `aria-checked` to the current theme, toggles and persists the choice on click, and follows OS theme changes only until the user picks a theme (a saved choice, or a click during this visit). Saved values count only if they are `light` or `dark` (`isValid()`, the same rule as the head script).

The switch's visual state is driven entirely by CSS selectors on `.theme-switch[aria-checked="true"]` (knob position, sun/moon icon). JS only sets `data-theme` and `aria-checked`.

## Conventions

- `css/styles.css` must use only `var(--token)` colors. Add any new color as a token in both theme blocks of `theme.css`, not as a hex value in `styles.css`.
- Color tokens carry WCAG 2.1 contrast-ratio comments. When changing a color, recompute the ratios and update the comments. Measure against the background the element actually sits on: the header, cards, form, and table use `--color-surface`, not `--color-bg`. The page promises "Text and controls meet WCAG AA in both themes", so text needs ≥4.5:1 and UI components need ≥3:1.
- Transitions are listed explicitly in `styles.css` and disabled under `prefers-reduced-motion`. Add new themed elements to that transition list if they should animate.
