<div align="center">

![Баннер](assets/banner.png)

# 🎄 С Новым Годом, любимая ❤️

**Персональный новогодний сайт-поздравление: неоновая надпись, гирлянда, снежинки, счётчик «мы вместе», письмо с печатающимся текстом и галерея наших фото.**

[![Открыть сайт](https://img.shields.io/badge/🎁_Открыть_сайт-ff6b9d?style=for-the-badge&logoColor=white)](https://mafickx.github.io/newyear-girlfriend/)
[![GitHub Pages](https://img.shields.io/badge/hosted_on-GitHub_Pages-222?style=for-the-badge&logo=githubpages&logoColor=white)](https://github.com/Mafickx)

![HTML](https://img.shields.io/badge/HTML5-e34f26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572b6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-f7df1e?style=flat-square&logo=javascript&logoColor=black)
![Dependencies](https://img.shields.io/badge/dependencies-0-4dff88?style=flat-square)

</div>

---

## ✨ Что внутри

- 🎆 **Неоновая надпись** «С Новым Годом» рукописным шрифтом на фоне, с мерцанием
- 🎄 **Гирлянда** с цветными мигающими лампочками
- ❄️ **Снежинки** и мигающие **звёзды**
- 🖱️ **Свечение под курсором** (на десктопе)
- 💞 **Счётчик «Мы вместе»** — дни, часы, минуты, секунды с правильными склонениями
- 💌 **Письмо** с анимацией появления и печатающимся текстом
- 📸 **Галерея фото** с лайтбоксом, свайпами и клавиатурой
- 📱 **Адаптив** и корректные safe-areas на iPhone
- ⚡ **Ноль зависимостей** — чистые HTML, CSS и JavaScript

## 🚀 Как открыть

Сайт задеплоен на GitHub Pages:

👉 **[https://mafickx.github.io/newyear-girlfriend/](https://mafickx.github.io/newyear-girlfriend/)**

## 🛠 Как поменять под себя

Все настройки — в начале `script.js`:

| Что | Где | Пример |
| --- | --- | --- |
| Дата начала отношений | `START_DATE` | `new Date('2026-11-01T20:50:00')` |
| Текст письма | `LETTER_TEXT` | многострочная строка |
| Скорость печати | `TYPING_SPEED` | `38` (мс на символ) |
| Фото для галереи | `PHOTOS` | массив `{ src, caption }` |

Имя и текст на главной карточке — в `index.html`.

## 📸 Как добавить фото

1. Создай папку `photos/` рядом с `index.html`
2. Положи туда файлы `1.jpg`, `2.jpg`, …
3. В `script.js` обнови массив `PHOTOS`:

```js
const PHOTOS = [
  { src: 'photos/1.jpg', caption: 'Наша первая встреча' },
  { src: 'photos/2.jpg', caption: 'Тот самый закат' },
];