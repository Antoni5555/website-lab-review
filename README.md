python -m venv venv
venv\Scripts\activate
python.exe -m pip install --upgrade pip
pip install -r requirements.txt

django-admin startproject app
cd app

python manage.py makemigrations
python manage.py migrate
python manage.py runserver