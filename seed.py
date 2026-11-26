import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from tienda.models import Categoria, Producto

categorias_data = [
    {"nombre": "Mangas", "slug": "mangas", "descripcion": "Colección de mangas japoneses de diferentes géneros."},
    {"nombre": "Cómics", "slug": "comics", "descripcion": "Historietas y novelas gráficas."},
    {"nombre": "Desarrollo personal", "slug": "desarrollo-personal", "descripcion": "Libros de crecimiento personal y productividad."},
    {"nombre": "Novelas y ficción", "slug": "novelas-ficcion", "descripcion": "Historias de fantasía, aventura, romance y ficción."},
    {"nombre": "Tecnología y programación", "slug": "tecnologia-programacion", "descripcion": "Libros sobre programación, informática y tecnología."},
]

cats = {}
for c in categorias_data:
    obj, _ = Categoria.objects.get_or_create(slug=c["slug"], defaults=c)
    cats[c["slug"]] = obj

productos_data = [
    # Mangas
    ("mangas", "MAN-001", "One Piece - Volumen 1", "Eiichiro Oda", "El inicio de la gran aventura pirata de Monkey D. Luffy.", "Monkey D. Luffy sueña con convertirse en el Rey de los Piratas tras comer la fruta Gomu Gomu. Formato Tankobon, 208 páginas.", "39.00", 15, "https://covers.openlibrary.org/b/isbn/9781569319017-L.jpg"),
    ("mangas", "MAN-002", "Naruto - Volumen 1", "Masashi Kishimoto", "Conoce a Naruto Uzumaki, el joven ninja que sueña con ser Hokage.", "Naruto Uzumaki busca el reconocimiento de la Aldea de la Hoja mientras entrena en la Academia Ninja. 192 páginas.", "38.00", 20, "https://covers.openlibrary.org/b/isbn/9781569319000-L.jpg"),
    ("mangas", "MAN-003", "Dragon Ball - Volumen 1", "Akira Toriyama", "Goku y Bulma emprenden la búsqueda de las siete Esferas del Dragón.", "El clásico atemporal de Akira Toriyama sobre artes marciales, amistad y aventuras. 192 páginas.", "39.00", 12, "https://covers.openlibrary.org/b/isbn/9781569319208-L.jpg"),
    ("mangas", "MAN-004", "Attack on Titan - Vol. 1", "Hajime Isayama", "La humanidad vive encerrada tras tres muros gigantescos contra los Titanes.", "Cuando aparece un Titán Colosal capaz de romper la muralla exterior, Eren Jaeger jura defender a la humanidad. 192 páginas.", "42.00", 18, "https://covers.openlibrary.org/b/isbn/9781612620244-L.jpg"),
    # Cómics
    ("comics", "COM-001", "Watchmen", "Alan Moore & Dave Gibbons", "La novela gráfica que redefinió el género de superhéroes en plena Guerra Fría.", "En un 1985 alternativo, el asesinato de un antiguo vigilante desencadena una investigación que amenaza al mundo.", "75.00", 10, "https://covers.openlibrary.org/b/isbn/9780930289232-L.jpg"),
    ("comics", "COM-002", "Batman: El Regreso del Caballero Oscuro", "Frank Miller", "Bruce Wayne vuelve a ponerse la capa tras diez años de retiro.", "A sus 55 años, Batman regresa frente a una ola de violencia en Ciudad Gótica.", "68.00", 14, "https://covers.openlibrary.org/b/isbn/9781563893421-L.jpg"),
    ("comics", "COM-003", "Maus: Relato de un Superviviente", "Art Spiegelman", "Obra ganadora del Premio Pulitzer sobre la supervivencia en el Holocausto.", "Relato biográfico narrado a través de entrevistas con el padre del autor en la Polonia ocupada.", "62.00", 12, "https://covers.openlibrary.org/b/isbn/9780679748403-L.jpg"),
    ("comics", "COM-004", "Spider-Man: La Última Cacería de Kraven", "J.M. DeMatteis", "Uno de los arcos más oscuros e intensos de Spider-Man.", "Kraven el Cazador ejecuta un plan para derrotar definitivamente al trepamuros en Nueva York.", "58.00", 16, "https://covers.openlibrary.org/b/isbn/9780785134503-L.jpg"),
    # Desarrollo personal
    ("desarrollo-personal", "DES-001", "Hábitos Atómicos", "James Clear", "Método práctico para construir buenos hábitos con cambios del 1% diario.", "James Clear explica cómo las pequeñas mejoras cotidianas se acumulan hasta generar resultados extraordinarios.", "52.00", 20, "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg"),
    ("desarrollo-personal", "DES-002", "Padre Rico, Padre Pobre", "Robert T. Kiyosaki", "Lecciones fundamentales sobre educación financiera, activos y pasivos.", "Desmonta el mito de que se necesita un sueldo alto para construir riqueza.", "45.00", 18, "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg"),
    ("desarrollo-personal", "DES-003", "Cómo Ganar Amigos e Influir sobre las Personas", "Dale Carnegie", "Guía clásica de comunicación efectiva, empatía y liderazgo.", "Principios claros y ejemplos reales para mejorar las relaciones personales y profesionales.", "42.00", 15, "https://covers.openlibrary.org/b/isbn/9780671027032-L.jpg"),
    ("desarrollo-personal", "DES-004", "El Hombre en Busca de Sentido", "Viktor E. Frankl", "Reflexiones sobre la resiliencia humana y el propósito de vida.", "El psiquiatra Viktor Frankl presenta las bases de la logoterapia tras sobrevivir a los campos de concentración.", "39.00", 14, "https://covers.openlibrary.org/b/isbn/9780807014295-L.jpg"),
    # Novelas y ficción
    ("novelas-ficcion", "NOV-001", "El Señor de los Anillos: La Comunidad del Anillo", "J.R.R. Tolkien", "El viaje de Frodo Bolsón para destruir el Anillo Único.", "Primera parte de la obra maestra de fantasía épica de J.R.R. Tolkien.", "65.00", 10, "https://covers.openlibrary.org/b/isbn/9780547928210-L.jpg"),
    ("novelas-ficcion", "NOV-002", "Dune", "Frank Herbert", "La epopeya de ciencia ficción ambientada en el planeta desértico Arrakis.", "Paul Atreides enfrenta la traición política en el único planeta fuente de la especia melange.", "59.00", 14, "https://covers.openlibrary.org/b/isbn/9780441172719-L.jpg"),
    ("novelas-ficcion", "NOV-003", "Harry Potter y la Piedra Filosofal", "J.K. Rowling", "El primer año de Harry Potter en el Colegio Hogwarts.", "Harry descubre sus habilidades mágicas y el misterio oculto detrás de la Piedra Filosofal.", "55.00", 22, "https://covers.openlibrary.org/b/isbn/9780590353427-L.jpg"),
    ("novelas-ficcion", "NOV-004", "Cien Años de Soledad", "Gabriel García Márquez", "La saga de la familia Buendía en el mítico pueblo de Macondo.", "Cumbre del realismo mágico a lo largo de siete generaciones de la familia Buendía.", "49.00", 16, "https://covers.openlibrary.org/b/isbn/9780060883287-L.jpg"),
    # Tecnología y programación
    ("tecnologia-programacion", "TEC-001", "Código Limpio (Clean Code)", "Robert C. Martin", "Manual de estilo para el desarrollo ágil y buenas prácticas de software.", "Principios y patrones esenciales para escribir código legible, mantenible y profesional.", "85.00", 12, "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg"),
    ("tecnologia-programacion", "TEC-002", "El Programador Pragmático", "Andrew Hunt & David Thomas", "Guía práctica para convertirse en un desarrollador integral y resolutivo.", "Técnicas arquitectónicas y de responsabilidad profesional para proyectos empresariales.", "79.00", 15, "https://covers.openlibrary.org/b/isbn/9780135957059-L.jpg"),
    ("tecnologia-programacion", "TEC-003", "Python Crash Course", "Eric Matthes", "Introducción práctica basada en proyectos para dominar Python.", "Cubre fundamentos del lenguaje y desarrollo de aplicaciones web y visualización de datos.", "72.00", 18, "https://covers.openlibrary.org/b/isbn/9781593279288-L.jpg"),
    ("tecnologia-programacion", "TEC-004", "Diseño de Aplicaciones Intensivas en Datos", "Martin Kleppmann", "Arquitectura de software, bases de datos escalables y sistemas distribuidos.", "Analiza los principios detrás de bases de datos modernas y procesamiento de flujos de datos.", "95.00", 10, "https://covers.openlibrary.org/b/isbn/9781449373320-L.jpg"),
]

for cat_slug, sku, nombre, autor, d_corta, d_larga, precio, stock, img_url in productos_data:
    Producto.objects.get_or_create(
        sku=sku,
        defaults={
            "categoria": cats[cat_slug],
            "nombre": nombre,
            "autor": autor,
            "descripcion_corta": d_corta,
            "descripcion_larga": d_larga,
            "precio": precio,
            "stock": stock,
            "imagen_url": img_url,
        }
    )

print("¡Listo! 5 categorías y 20 productos cargados correctamente.")