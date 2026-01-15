from django.shortcuts import render
from django.http import Http404

from .data import products, products_by_id


def filter_products(category=None):
    """Фильтрует товары по категории."""
    if not category:
        return products
    return [
        product for product in products
        if product['category'] == category
    ]


def index(request):
    """Возвращает HTML-страницу товаров с возможностью фильтрации."""
    template = 'main/index.html'
    category = request.GET.get('category')
    filtered_products = filter_products(category)
    categories = sorted({product['category'] for product in products})
    context = {
        'products': list(reversed(filtered_products)),
        'categories': categories,
        'current_category': category,
    }
    return render(request, template, context)


def category_products(request, category_slug):
    """Отображает страницу с публикациями выбранной категории."""
    template = 'main/category.html'
    products = filter_products(category=category_slug)
    context = {
        'category': category_slug,
        'products': products,
    }
    return render(request, template, context)


def product_detail(request, id):
    """
    Отображает страницу с деталями публикации.
    Вызывает 404, если публикация не найдена.
    """
    template = 'main/detail.html'
    if id not in products_by_id:
        raise Http404('Публикация не найдена')
    context = {'product': products_by_id[id]}
    return render(request, template, context)
