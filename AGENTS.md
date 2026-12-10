
- Theme: light is the default (html renders with class "light"); the pre-paint script in __root.tsx removes it only when localStorage theme is "dark". Keep root script, ThemeToggle and the .light CSS convention aligned to avoid a flash.
