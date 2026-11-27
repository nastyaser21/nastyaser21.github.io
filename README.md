# Лендинг Анастасии Серебряковой

Сайт-визитка: аудит клиентского пути и внедрение ИИ. Адрес: https://nastyaser21.github.io

## Как поменять текст, цифры или ссылки
Все тексты лежат в одном файле `content.ts`. Попросите Claude Code: «Поменяй в content.ts …». Разметку трогать не нужно.

Фото: `public/photo.jpg`. Превью для ссылок: `public/og.jpg`. Иконки: `app/favicon.ico`, `app/apple-icon.png`.

## Как посмотреть локально
```
npm install
npm run dev
```
Открыть http://localhost:3000

## Как публикуется
Каждое изменение в ветке `main` на GitHub автоматически собирается и публикуется на GitHub Pages (`.github/workflows/deploy.yml`).
