from django.urls import path

from . import views

app_name = 'main'

urlpatterns = [
    path('', views.index, name='index'),
    path('products/<int:id>/', views.product_detail, name='product_detail'),
    path('category/<slug:category_slug>/', views.category_products,
         name='category_products'),
]
