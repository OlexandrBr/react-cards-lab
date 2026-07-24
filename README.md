# React — компоненти та пропси (лабораторна)

Проєкт на React + Vite, підготовлений до публікації на GitHub Pages.

Чотири вкладки: картка фільму, картка користувача, годинник (`useState` + `useEffect`)
та картка улюбленця — усі дані передаються через пропси.

## Підготовка до GitHub Pages

| Налаштування | Файл | Навіщо |
|---|---|---|
| `base: "./"` | `vite.config.js` | сайт лежить у підпапці `/<repo>/`, шляхи до бандлів мають бути відносними |
| `homepage` | `package.json` | адреса опублікованого застосунку |
| `gh-pages` + скрипт `deploy` | `package.json` | публікація вмісту `dist` у гілку `gh-pages` |
| `.nojekyll` | `public/` | GitHub Pages не обробляє збірку через Jekyll |

## Розгортання

```bash
npm install
npm run deploy
```

Далі: **Settings → Pages → Source: Deploy from a branch → gh-pages / (root)**.

Через хвилину сайт доступний за `https://<username>.github.io/<repo>/`.
