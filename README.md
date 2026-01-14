# Django Project Setup

## Установка и запуск проекта

### 1. Создание и активация виртуального окружения
```bash
python -m venv venv
venv\Scripts\activate
```

### 2. Обновление pip и установка зависимостей
```bash
python.exe -m pip install --upgrade pip
pip install -r requirements.txt
```

### 3. Создание Django-проекта
```bash
django-admin startproject app
cd app

python manage.py makemigrations
python manage.py migrate
python manage.py runserver
```