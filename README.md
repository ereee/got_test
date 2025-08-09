# Google Sheets Proxy (Railway)

Легкий проксі-сервер, який викликає ваш Google Apps Script Web App для створення Google Таблиць.
Потрібен, щоб я (ChatGPT) міг створювати таблиці за вашою командою без ручних кліків.

## Швидкий старт на Railway
1. Створіть новий проект на https://railway.app/ → Deploy from Repo/Zip → завантажте цей ZIP.
2. Після деплою зайдіть у **Variables** та встановіть:
   - `GOOGLE_SCRIPT_URL` = ваш URL вебапки Apps Script (exec)
   - `TOKEN` = ваш секретний токен, який перевіряється у скрипті
3. Відкрийте `https://<your-app>.up.railway.app/create?name=test` — має повернути JSON з `url`.
4. Надішліть цей URL мені — і я зможу викликати ваш проксі за вашою командою.

> Значення за замовчуванням уже прописані у коді:
> - GOOGLE_SCRIPT_URL = ваш поточний exec-URL
> - TOKEN = 1234567890
> Рекомендовано все ж винести їх у Variables на Railway та/або змінити токен.

## Локальний запуск (опціонально)
```bash
npm install
node server.js
# або
GOOGLE_SCRIPT_URL="..." TOKEN="..." node server.js
```

## Маршрути
- `GET /` — health-check.
- `GET /create?name=<sheet-name>` — створює таблицю через Apps Script і повертає JSON з `url`.

## Безпека
- Тримайте ваш `TOKEN` у Variables на Railway.
- Ротуйте токен у Apps Script та на Railway, коли потрібно.
