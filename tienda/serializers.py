from rest_framework import serializers
from .models import Categoria, Producto

class CategoriaSerializer(serializers.ModelSerializer):
    total_productos = serializers.IntegerField(source='productos.count', read_only=True)

    class Meta:
        model = Categoria
        fields = ['id', 'nombre', 'slug', 'descripcion', 'total_productos']


class ProductoSerializer(serializers.ModelSerializer):
    categoria_nombre = serializers.CharField(source='categoria.nombre', read_only=True)
    categoria_slug = serializers.CharField(source='categoria.slug', read_only=True)

    class Meta:
        model = Producto
        fields = [
            'id', 'sku', 'nombre', 'autor', 'categoria', 'categoria_nombre',
            'categoria_slug', 'descripcion_corta', 'descripcion_larga',
            'precio', 'stock', 'imagen_url', 'imagen', 'activo'
        ]