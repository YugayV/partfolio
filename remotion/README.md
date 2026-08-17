# Remotion — видео для портфолио

Видео на React ([Remotion](https://remotion.dev)) в палитре сайта из `../index.html`.
Статичный сайт эта папка не затрагивает.

## Установка

```bash
cd remotion
npm install
```

## Работа

```bash
npm run dev      # Remotion Studio с превью и редактором пропсов
npm run render   # рендер в out/portfolio-intro.mp4
```

## Структура

| Файл | Назначение |
| --- | --- |
| `src/index.ts` | точка входа, `registerRoot` |
| `src/Root.tsx` | список композиций и их параметры (fps, размер, длительность, пропсы) |
| `src/PortfolioIntro.tsx` | сама заставка: имя, роль, тэглайн, ссылка на GitHub |
| `src/theme.ts` | цвета и шрифты, совпадающие с `:root` в `index.html` |
| `remotion.config.ts` | настройки рендера |

Композиция `PortfolioIntro`: 1920×1080, 30 fps, 240 кадров (8 секунд).
Текст меняется через `defaultProps` в `src/Root.tsx` или прямо в Studio.

## Заметки

- Шрифты (Space Grotesk, Inter, JetBrains Mono) грузятся через `@remotion/google-fonts`,
  то есть при рендере нужен доступ к `fonts.gstatic.com`.
- Remotion при первом запуске скачивает Chrome Headless Shell. Если он уже есть в системе,
  можно указать свой: `npx remotion render PortfolioIntro out/video.mp4 --browser-executable=/путь/к/chrome`.
