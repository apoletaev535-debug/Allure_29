# Allure — обновлённый сайт
Готово:
- Пункт «Документы» убран из меню (desktop и mobile).
- Добавлены и подключены иконки: `favicon.svg` и `apple-touch-icon.png`.
- Форма подключена к Formspree (нужен ваш endpoint).

## Включить отправку формы (Formspree)
1. Зайдите на https://formspree.io и создайте форму → получите endpoint вида `https://formspree.io/f/abcdwxyz`.
2. В файле `index.html` найдите тег `<form ... action="https://formspree.io/f/ENDPOINT" ...>` и замените `ENDPOINT` на ваш код (например `abcdwxyz`).
3. Готово. Сообщения будут приходить на указанную почту.
4. (Опционально) В Formspree можно настроить reCAPTCHA и автоответ.

## Публикация на GitHub Pages
1. Загрузите все файлы в репозиторий (корень).
2. Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.
3. Откройте выданный адрес.

