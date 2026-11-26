from rest_framework import viewsets, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.db import transaction
from .models import Categoria, Producto
from .serializers import CategoriaSerializer, ProductoSerializer

class CategoriaViewSet(viewsets.ModelViewSet):
    queryset = Categoria.objects.all()
    serializer_class = CategoriaSerializer


class ProductoViewSet(viewsets.ModelViewSet):
    serializer_class = ProductoSerializer

    def get_queryset(self):
        queryset = Producto.objects.filter(activo=True).select_related('categoria')
        categoria_slug = self.request.query_params.get('categoria')
        if categoria_slug and categoria_slug != 'todas':
            queryset = queryset.filter(categoria__slug=categoria_slug)
        return queryset


@api_view(['POST'])
def procesar_compra(request):
    """
    Recibe una lista de items [{'id': 1, 'cantidad': 2}, ...]
    Verifica stock y descuenta el inventario en la base de datos.
    """
    items = request.data.get('items', [])
    if not items:
        return Response({'error': 'El carrito está vacío.'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        with transaction.atomic():
            for item in items:
                producto = Producto.objects.select_for_update().get(id=item['id'])
                cantidad = int(item['cantidad'])
                if producto.stock < cantidad:
                    return Response(
                        {'error': f'Stock insuficiente para {producto.nombre}. Disponible: {producto.stock}'},
                        status=status.HTTP_400_BAD_REQUEST
                    )
                producto.stock -= cantidad
                producto.save()
        return Response({'mensaje': 'Compra procesada e inventario actualizado correctamente.'})
    except Producto.DoesNotExist:
        return Response({'error': 'Uno de los productos no existe.'}, status=status.HTTP_404_NOT_FOUND)