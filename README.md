<h1 align="center">KEYBOARD</h1>

<p align="center">Витрина клавиатур: фильтр, составная шапка и модальные окна.</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/Django%205.2-092E20?style=flat-square&logo=django&logoColor=white" alt="Django 5.2" />
  <img src="https://img.shields.io/badge/Bootstrap-7952B3?style=flat-square&logo=bootstrap&logoColor=white" alt="Bootstrap" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript" />
</p>

![Витрина на компьютере и смартфоне](docs/preview.webp)

Тестовое задание для собеседования, условие — в [TASK.md](TASK.md).

## Что сделано

- **Модальные окна.** Одна HTML-обёртка на три окна: по таймеру, при прокрутке до футера и по кнопке «Связаться». За сессию автоматически открывается только одно, а после отправки формы они больше не появляются. Открытое окно новым не перебивается, закрыть его можно крестиком, кликом мимо или клавишей Esc.
- **Шапка.** Бегущая строка, скрывающаяся при прокрутке полоса и основное меню с бургером на маленьких экранах.
- **Витрина.** Карточки товаров с фильтром по категориям и отдельными страницами.
- **Адаптив** под планшеты и смартфоны.

Товары хранятся в `app/main/data.py`, база для них не нужна. Формы — заглушки, как и просили в задании.

## Запуск

```bash
git clone https://github.com/Antoni5555/website-lab-review.git
cd website-lab-review

python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

cd app
python manage.py migrate
python manage.py runserver
```

Сайт откроется на <http://127.0.0.1:8000>.
