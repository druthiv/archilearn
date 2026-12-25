# ArchiLearn website

Jekyll site published by GitHub Pages from the `main` branch. The owner is not a programmer: explain changes in plain words.

- Must build with GitHub Pages' built-in Jekyll. Only use its supported plugins. No npm, build steps or external scripts.
- The owner edits content through Pages CMS. If you add or rename a content field, update `.pages.yml` to match.
- Content: `_data/home.yml`, `_data/settings.yml`, `_data/design.yml`, `_posts`, `_news`, `_materials`, `_suppliers`, `_extra`, `about.md`, `contact.md`.
- Links and images inside content start with `/`. `_includes/text.html` adds the site's base path, so don't use Liquid in content.
- Colours, fonts and text size come from `_data/design.yml`. The brand kit is light only, with no dark mode. Check laptop and phone width.
- Factual claims about materials, rules or mining need a source link.
