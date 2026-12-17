# Учебная практика

Блог на React + TypeScript + Redux Toolkit приложение по Figma-макету

## Запуск

```bash
npm install
npm run dev     # локальная разработка
npm run build   # продакшн-сборка в dist/
npm run lint
```

## Состояние

Состояние реализовано на Redux (`src/features/posts/postsSlice.ts`): `addPost`, `deletePost`, `updatePost`, `toggleComments`, `addComment`, `deleteComment`.

Начальное состояние взято из макета.
