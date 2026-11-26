import { useEffect, useState } from 'react';

const API_URL = 'http://127.0.0.1:8000/api';

function obtenerTitulo(p) {
  return p.titulo || p.nombre || p.title || p.name || 'Libro BOOKVERCE';
}

function obtenerAutor(p) {
  return p.autor || p.author || p.escritor || 'Autor Editorial';
}

function obtenerCategoriaNombre(p) {
  if (p.categoria_nombre) return p.categoria_nombre;
  if (typeof p.categoria === 'object' && p.categoria !== null) return p.categoria.nombre || 'Catálogo';
  return 'Catálogo';
}

function obtenerCategoriaSlug(p) {
  if (p.categoria_slug) return p.categoria_slug;
  if (typeof p.categoria === 'object' && p.categoria !== null) return p.categoria.slug || '';
  return '';
}

function obtenerImagen(p) {
  return p.imagen_url || p.imagen || p.portada || p.image || '';
}

const SINOPSIS_CATALOGO = [
  { clave: 'one piece', texto: 'Monkey D. Luffy zarpa desde el East Blue con el sueño de encontrar el legendario tesoro One Piece y convertirse en el Rey de los Piratas. En este primer volumen (Romance Dawn), conoce al espadachín Roronoa Zoro y a la navegante Nami.' },
  { clave: 'chainsaw', texto: 'Denji es un joven cazador de demonios endeudado que sobrevive junto a Pochita, su demonio motosierra. Tras una traición mortal, ambos se fusionan dando origen a Chainsaw Man.' },
  { clave: 'jujutsu', texto: 'Yuji Itadori posee una fuerza física sobrehumana, pero lleva una vida tranquila hasta que ingiere un dedo maldito de Ryomen Sukuna para salvar a sus compañeros.' },
  { clave: 'berserk', texto: 'En un mundo medieval oscuro plagado de demonios y nobles corruptos, Guts, el Espadachín Negro, blande una gigantesca espada en busca de venganza.' },
  { clave: 'demon slayer', texto: 'En la era Taisho de Japón, Tanjiro Kamado emprende un peligroso viaje para convertirse en cazador de demonios y devolverle la humanidad a su hermana Nezuko.' },
  { clave: 'batman', texto: 'Relato definitivo sobre los primeros meses de Bruce Wayne como vigilante en Gotham City y su alianza inicial con el teniente James Gordon contra el crimen.' },
  { clave: 'spider', texto: 'Peter Parker equilibra su vida como estudiante y fotógrafo del Daily Bugle mientras enfrenta a villanos clásicos en Nueva York.' },
  { clave: 'watchmen', texto: 'En una realidad alternativa de 1985, el asesinato de un antiguo vigilante desata una conspiración que amenaza con desencadenar una guerra nuclear.' },
  { clave: 'invincible', texto: 'Mark Grayson parece un adolescente común, hasta que cumple diecisiete años, desarrolla los poderes de su padre Omni-Man y descubre un oscuro secreto.' },
  { clave: 'hábitos', texto: 'James Clear presenta un método práctico basado en evidencia científica para construir buenos hábitos mediante mejoras diarias del 1%.' },
  { clave: 'habitos', texto: 'James Clear presenta un método práctico basado en evidencia científica para construir buenos hábitos mediante mejoras diarias del 1%.' },
  { clave: 'poder del ahora', texto: 'Guía de transformación personal para silenciar el ruido mental, dejar atrás la ansiedad y vivir plenamente el momento presente.' },
  { clave: 'piense', texto: 'Napoleon Hill sintetiza trece principios fundamentales de mentalidad, propósito definido y perseverancia para alcanzar el éxito.' },
  { clave: 'deep work', texto: 'Cal Newport explica cómo desarrollar la capacidad de concentración profunda sin distracciones en una economía hiperconectada.' },
  { clave: 'dune', texto: 'En el desértico planeta Arrakis, única fuente de la especia melange, Paul Atreides debe sobrevivir a la traición política y asumir su destino.' },
  { clave: '1984', texto: 'En una sociedad totalitaria vigilada permanentemente por el Gran Hermano, Winston Smith busca en secreto una forma de rebelión intelectual.' },
  { clave: 'tres cuerpos', texto: 'Un proyecto secreto envía señales al espacio que son captadas por una civilización alienígena al borde del colapso.' },
  { clave: 'sombra del viento', texto: 'En la Barcelona de 1945, Daniel Sempere rescata un libro maldito del Cementerio de los Libros Olvidados y descubre una trama de intriga.' },
  { clave: 'clean code', texto: 'Robert C. Martin detalla principios, patrones y buenas prácticas de ingeniería de software para escribir código limpio y mantenible.' },
  { clave: 'python', texto: 'Curso intensivo orientado a proyectos reales desde sintaxis básica hasta desarrollo web y visualización de datos.' },
  { clave: 'data', texto: 'Análisis profundo de la arquitectura detrás de las bases de datos modernas, sistemas distribuidos y procesamiento a gran escala.' },
  { clave: 'pragmatic', texto: 'Clásico indispensable de la ingeniería de software con consejos prácticos sobre arquitectura desacoplada y mejora continua.' },
];

function obtenerDescripcion(p) {
  const descApi = p.descripcion_larga || p.descripcion_corta || p.descripcion || p.sinopsis;
  if (descApi && String(descApi).trim().length > 10) return descApi;
  const titulo = obtenerTitulo(p);
  const autor = obtenerAutor(p);
  const encontrada = SINOPSIS_CATALOGO.find((item) => titulo.toLowerCase().includes(item.clave));
  return encontrada
    ? encontrada.texto
    : `Obra destacada "${titulo}", escrita por ${autor}. Edición física seleccionada para el catálogo de ${obtenerCategoriaNombre(p)} en BOOKVERCE.`;
}

function tienePromo(prod) {
  return Number(prod.id) % 2 === 1;
}

function generarPortadaLibro(producto) {
  const img = obtenerImagen(producto);
  if (img && !img.includes('placehold.co')) return img;
  const colores = {
    'mangas': ['#0f172a', '#0056b3'],
    'comics': ['#7f1d1d', '#dc2626'],
    'desarrollo-personal': ['#064e3b', '#059669'],
    'novelas-ficcion': ['#312e81', '#4f46e5'],
    'tecnologia-programacion': ['#1e293b', '#0284c7'],
  };
  const [c1, c2] = colores[obtenerCategoriaSlug(producto)] || ['#1e293b', '#0056b3'];
  const tituloCorto = encodeURIComponent(obtenerTitulo(producto).slice(0, 24));
  const autorCorto = encodeURIComponent(obtenerAutor(producto).slice(0, 22));
  const catCorta = encodeURIComponent(obtenerCategoriaNombre(producto).toUpperCase());

  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='420' viewBox='0 0 300 420'>
    <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='${c1}'/><stop offset='100%' stop-color='${c2}'/></linearGradient></defs>
    <rect width='300' height='420' fill='url(#g)'/>
    <rect x='14' y='0' width='8' height='420' fill='rgba(0,0,0,0.35)'/>
    <rect x='34' y='34' width='232' height='352' fill='none' stroke='rgba(255,255,255,0.28)' stroke-width='1.5'/>
    <text x='150' y='74' fill='rgba(255,255,255,0.85)' font-family='sans-serif' font-size='11' font-weight='bold' text-anchor='middle' letter-spacing='2'>${catCorta}</text>
    <line x1='90' y1='88' x2='210' y2='88' stroke='rgba(255,255,255,0.4)' stroke-width='1'/>
    <text x='150' y='195' fill='#ffffff' font-family='sans-serif' font-size='18' font-weight='bold' text-anchor='middle'>${tituloCorto}</text>
    <text x='150' y='230' fill='rgba(255,255,255,0.8)' font-family='sans-serif' font-size='13' text-anchor='middle'>${autorCorto}</text>
    <text x='150' y='366' fill='rgba(255,255,255,0.75)' font-family='sans-serif' font-size='11' font-weight='bold' text-anchor='middle' letter-spacing='3'>BOOKVERCE</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${svg}`;
}

export default function App() {
  const [categorias, setCategorias] = useState([]);
  const [todosProductos, setTodosProductos] = useState([]);
  const [categoriaActiva, setCategoriaActiva] = useState('todos');
  const [ultimaCategoriaInteres, setUltimaCategoriaInteres] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const [ordenPrecio, setOrdenPrecio] = useState('relevancia');
  const [productoDetalle, setProductoDetalle] = useState(null);
  const [carrito, setCarrito] = useState([]);
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [checkoutAbierto, setCheckoutAbierto] = useState(false);
  const [comprobante, setComprobante] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [errorApi, setErrorApi] = useState('');

  // Marketing: cupón de descuento
  const [codigoCupon, setCodigoCupon] = useState('');
  const [descuentoAplicado, setDescuentoAplicado] = useState(0);
  const [mensajeCupon, setMensajeCupon] = useState('');

  // Analítica básica de comportamiento del usuario
  const [analitica, setAnalitica] = useState({
    vistasPagina: 1,
    productosVistos: 0,
    busquedasRealizadas: 0,
    agregadosCarrito: 0,
  });

  const [cliente, setCliente] = useState({
    nombre: '',
    email: '',
    telefono: '',
    direccion: '',
    metodo: 'Tarjeta de Crédito / Débito',
  });

  const cargarDatos = async () => {
    try {
      setCargando(true);
      setErrorApi('');
      const [resCat, resProd] = await Promise.all([
        fetch(`${API_URL}/categorias/`),
        fetch(`${API_URL}/productos/`),
      ]);
      if (!resCat.ok || !resProd.ok) throw new Error('Error de respuesta');
      setCategorias(await resCat.json());
      setTodosProductos(await resProd.json());
    } catch {
      setErrorApi('No se pudo conectar con Django en http://127.0.0.1:8000/api. Verifica que python manage.py runserver esté activo.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const normalizar = (texto) =>
    String(texto || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const termino = normalizar(busqueda.trim());

  const productosFiltrados = todosProductos.filter((prod) => {
    const slugProd = obtenerCategoriaSlug(prod);
    const coincideCat = categoriaActiva === 'todos' || slugProd === categoriaActiva;
    if (!coincideCat) return false;
    if (!termino) return true;
    return (
      normalizar(obtenerTitulo(prod)).includes(termino) ||
      normalizar(obtenerAutor(prod)).includes(termino) ||
      normalizar(obtenerCategoriaNombre(prod)).includes(termino)
    );
  });

  const productosOrdenados = [...productosFiltrados].sort((a, b) => {
    if (ordenPrecio === 'menor') return Number(a.precio) - Number(b.precio);
    if (ordenPrecio === 'mayor') return Number(b.precio) - Number(a.precio);
    return 0;
  });

  const categoriaRef =
    ultimaCategoriaInteres ||
    (carrito.length > 0 ? obtenerCategoriaSlug(carrito[carrito.length - 1]) : 'mangas');

  const productosRecomendados = todosProductos
    .filter((p) => p.stock > 0 && (!categoriaRef || obtenerCategoriaSlug(p) === categoriaRef))
    .slice(0, 4);

  const recomendadosModal = productoDetalle
    ? todosProductos
        .filter((p) => p.id !== productoDetalle.id && obtenerCategoriaSlug(p) === obtenerCategoriaSlug(productoDetalle))
        .slice(0, 3)
    : [];

  const abrirDetalle = (prod) => {
    setProductoDetalle(prod);
    setUltimaCategoriaInteres(obtenerCategoriaSlug(prod));
    setAnalitica((prev) => ({ ...prev, productosVistos: prev.productosVistos + 1 }));
  };

  const agregarAlCarrito = (producto, cantidadAgregar = 1) => {
    setUltimaCategoriaInteres(obtenerCategoriaSlug(producto));
    setAnalitica((prev) => ({ ...prev, agregadosCarrito: prev.agregadosCarrito + 1 }));
    setCarrito((prev) => {
      const existe = prev.find((i) => i.id === producto.id);
      if (existe) {
        const nuevaCant = Math.min(producto.stock, existe.cantidad + cantidadAgregar);
        return prev.map((i) => (i.id === producto.id ? { ...i, cantidad: nuevaCant } : i));
      }
      return [...prev, { ...producto, cantidad: Math.min(producto.stock, cantidadAgregar) }];
    });
    setCarritoAbierto(true);
  };

  const cambiarCantidad = (id, delta) => {
    setCarrito((prev) =>
      prev
        .map((item) => {
          if (item.id !== id) return item;
          const nueva = item.cantidad + delta;
          if (nueva > item.stock) return item;
          return { ...item, cantidad: nueva };
        })
        .filter((item) => item.cantidad > 0)
    );
  };

  const aplicarCupon = () => {
    const code = codigoCupon.trim().toUpperCase();
    if (code === 'BOOK10' || code === 'TECSUP10') {
      setDescuentoAplicado(0.1);
      setMensajeCupon('¡Cupón aplicado! 10% de descuento en tu compra.');
    } else {
      setDescuentoAplicado(0);
      setMensajeCupon('Cupón no válido. Prueba con BOOK10.');
    }
  };

  const totalItems = carrito.reduce((acc, i) => acc + i.cantidad, 0);
  const subtotal = carrito.reduce((acc, i) => acc + Number(i.precio) * i.cantidad, 0);
  const montoDescuento = subtotal * descuentoAplicado;
  const subtotalConDesc = subtotal - montoDescuento;
  const envio = subtotalConDesc >= 120 || subtotalConDesc === 0 ? 0 : 10;
  const totalPagar = subtotalConDesc + envio;
  const faltaEnvioGratis = Math.max(0, 120 - subtotalConDesc);

  const confirmarCompra = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_URL}/checkout/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cliente, items: carrito }),
    });
    const data = await res.json();
    if (res.ok) {
      setComprobante({
        codigo: `BV-${Math.floor(100000 + Math.random() * 900000)}`,
        fecha: new Date().toLocaleString('es-PE'),
        cliente: { ...cliente },
        items: [...carrito],
        subtotal,
        descuento: montoDescuento,
        envio,
        total: totalPagar,
      });
      setCarrito([]);
      setDescuentoAplicado(0);
      setCodigoCupon('');
      setMensajeCupon('');
      setCheckoutAbierto(false);
      setCarritoAbierto(false);
      cargarDatos();
    } else {
      alert(data.error || 'No se pudo procesar el pedido.');
    }
  };

  return (
    <div style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif", backgroundColor: '#f8fafc', minHeight: '100vh', color: '#1e293b', display: 'flex', flexDirection: 'column' }}>
      {/* BARRA SUPERIOR PROMOCIONAL */}
      <div style={{ backgroundColor: '#1e293b', color: '#f8fafc', fontSize: 12, padding: '8px 16px', textAlign: 'center' }}>
        🔥 PROMO: Usa el cupón <strong style={{ color: '#38bdf8' }}>BOOK10</strong> para <strong>10% DCTO</strong> | Envío GRATIS desde <strong>S/ 120.00</strong>
      </div>

      {/* CABECERA RESPONSIVA */}
      <header style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', position: 'sticky', top: 0, zIndex: 30, boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap' }}>
          {/* LOGO */}
          <div onClick={() => { setCategoriaActiva('todos'); setBusqueda(''); }} style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
            <img src="/logo-bookverce.png" alt="BOOKVERCE" onError={(e) => { e.currentTarget.style.display = 'none'; }} style={{ height: 44, objectFit: 'contain' }} />
            <div>
              <span style={{ fontSize: 21, fontWeight: 800, color: '#0056b3' }}>BOOK</span>
              <span style={{ fontSize: 21, fontWeight: 800, color: '#333333' }}>VERCE</span>
              <span style={{ display: 'block', fontSize: 10, color: '#64748b', letterSpacing: 1.5, fontWeight: 600 }}>STORE & COMICS</span>
            </div>
          </div>

          {/* BUSCADOR */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (busqueda.trim()) setAnalitica((prev) => ({ ...prev, busquedasRealizadas: prev.busquedasRealizadas + 1 }));
            }}
            style={{ flex: '1 1 280px', maxWidth: 500, display: 'flex', position: 'relative' }}
          >
            <input
              type="text"
              placeholder="Buscar título, autor o categoría..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              style={{ flex: 1, padding: '10px 34px 10px 14px', borderRadius: '8px 0 0 8px', border: '1.5px solid #cbd5e1', borderRight: 'none', fontSize: 14, outline: 'none' }}
            />
            {busqueda && (
              <button type="button" onClick={() => setBusqueda('')} style={{ position: 'absolute', right: 86, top: '50%', transform: 'translateY(-50%)', border: 'none', background: 'transparent', color: '#64748b', cursor: 'pointer' }}>✕</button>
            )}
            <button type="submit" style={{ backgroundColor: '#0056b3', color: '#fff', border: 'none', padding: '0 16px', borderRadius: '0 8px 8px 0', fontWeight: 600, cursor: 'pointer' }}>
              Buscar
            </button>
          </form>

          {/* BOTÓN CARRITO */}
          <button
            onClick={() => setCarritoAbierto(true)}
            style={{ backgroundColor: '#0056b3', color: '#fff', border: 'none', padding: '10px 16px', borderRadius: 8, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}
          >
            <span>Carrito</span>
            <span style={{ backgroundColor: '#fff', color: '#0056b3', borderRadius: 999, padding: '2px 8px', fontSize: 12, fontWeight: 800 }}>{totalItems}</span>
            <span>S/ {totalPagar.toFixed(2)}</span>
          </button>
        </div>

        {/* MENÚ DE CATEGORÍAS */}
        <nav style={{ backgroundColor: '#333333' }}>
          <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 16px', display: 'flex', gap: 4, overflowX: 'auto' }}>
            <button
              onClick={() => setCategoriaActiva('todos')}
              style={{ backgroundColor: categoriaActiva === 'todos' ? '#0056b3' : 'transparent', color: '#fff', border: 'none', padding: '11px 14px', fontSize: 13, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap' }}
            >
              Catálogo Completo
            </button>
            {categorias.map((cat) => (
              <button
                key={cat.id}
                onClick={() => { setCategoriaActiva(cat.slug); setUltimaCategoriaInteres(cat.slug); }}
                style={{ backgroundColor: categoriaActiva === cat.slug ? '#0056b3' : 'transparent', color: '#fff', border: 'none', padding: '11px 14px', fontSize: 13, fontWeight: 500, cursor: 'pointer', whiteSpace: 'nowrap' }}
              >
                {cat.nombre}
              </button>
            ))}
          </div>
        </nav>
      </header>

      {/* BANNER CAMPAÑA DE MARKETING */}
      <section style={{ background: 'linear-gradient(120deg, #003d82 0%, #0056b3 55%, #0284c7 100%)', color: '#fff', padding: '28px 16px' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ maxWidth: 620 }}>
            <span style={{ backgroundColor: '#f59e0b', color: '#0f172a', padding: '4px 10px', borderRadius: 999, fontSize: 11, fontWeight: 800 }}>
              CAMPAÑA LECTURA 2026 • HASTA 15% OFF
            </span>
            <h1 style={{ margin: '10px 0 6px', fontSize: 'clamp(22px, 4vw, 32px)', lineHeight: 1.2 }}>
              Descubre mundos épicos y domina la tecnología con BOOKVERCE
            </h1>
            <p style={{ margin: 0, fontSize: 14, opacity: 0.92 }}>
              Mangas, cómics, novelas y libros de programación con inventario actualizado en vivo y envíos a todo el país.
            </p>
          </div>
          <div style={{ backgroundColor: 'rgba(255,255,255,0.14)', padding: '14px 18px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.25)' }}>
            <span style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 }}>Cupón de bienvenida</span>
            <strong style={{ display: 'block', fontSize: 22, margin: '2px 0' }}>BOOK10</strong>
            <span style={{ fontSize: 12 }}>10% de descuento en tu carrito</span>
          </div>
        </div>
      </section>

      {/* CONTENIDO PRINCIPAL */}
      <main style={{ maxWidth: 1240, width: '100%', margin: '20px auto', padding: '0 16px', flex: 1 }}>
        {errorApi && (
          <div style={{ backgroundColor: '#fee2e2', color: '#991b1b', padding: 14, borderRadius: 8, marginBottom: 16 }}>
            <strong>Atención:</strong> {errorApi}
          </div>
        )}

        {/* FILTROS */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, flexWrap: 'wrap', gap: 10, backgroundColor: '#fff', padding: '12px 16px', borderRadius: 8, border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: 14, color: '#475569' }}>
            Mostrando <strong>{productosOrdenados.length}</strong> productos
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <label style={{ fontSize: 13, color: '#64748b' }}>Ordenar:</label>
            <select value={ordenPrecio} onChange={(e) => setOrdenPrecio(e.target.value)} style={{ padding: '7px 10px', borderRadius: 6, border: '1px solid #cbd5e1', fontSize: 13 }}>
              <option value="relevancia">Destacados</option>
              <option value="menor">Precio: menor a mayor</option>
              <option value="mayor">Precio: mayor a menor</option>
            </select>
          </div>
        </div>

        {/* GRILLA RESPONSIVA DE PRODUCTOS */}
        {cargando ? (
          <p style={{ textAlign: 'center', padding: 40, color: '#64748b' }}>Cargando catálogo...</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(245px, 1fr))', gap: 18 }}>
            {productosOrdenados.map((prod) => {
              const tituloLibro = obtenerTitulo(prod);
              const autorLibro = obtenerAutor(prod);
              const descLibro = obtenerDescripcion(prod);
              const promo = tienePromo(prod);
              const precioActual = Number(prod.precio);
              const precioAntes = (precioActual * 1.18).toFixed(2);

              return (
                <article key={prod.id} style={{ backgroundColor: '#fff', borderRadius: 12, border: '1px solid #e2e8f0', overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: '0 2px 8px rgba(15,23,42,0.04)' }}>
                  <div onClick={() => abrirDetalle(prod)} style={{ position: 'relative', cursor: 'pointer', backgroundColor: '#f1f5f9', height: 255, overflow: 'hidden' }}>
                    <img src={generarPortadaLibro(prod)} alt={tituloLibro} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <span style={{ position: 'absolute', top: 10, left: 10, backgroundColor: 'rgba(15,23,42,0.82)', color: '#fff', fontSize: 11, fontWeight: 600, padding: '4px 8px', borderRadius: 6 }}>
                      {obtenerCategoriaNombre(prod)}
                    </span>
                    {promo && (
                      <span style={{ position: 'absolute', top: 10, right: 10, backgroundColor: '#dc2626', color: '#fff', fontSize: 11, fontWeight: 800, padding: '4px 8px', borderRadius: 6 }}>
                        -15% OFF
                      </span>
                    )}
                  </div>

                  <div style={{ padding: 14, flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: 12, color: '#64748b' }}>{autorLibro}</span>
                    <h3 onClick={() => abrirDetalle(prod)} style={{ margin: '4px 0 6px', fontSize: 16, fontWeight: 700, color: '#0f172a', cursor: 'pointer' }}>
                      {tituloLibro}
                    </h3>
                    <p style={{ margin: '0 0 12px', fontSize: 13, color: '#475569', lineHeight: 1.4, flex: 1 }}>
                      {descLibro.length > 95 ? `${descLibro.slice(0, 95)}...` : descLibro}
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10, borderTop: '1px solid #f1f5f9' }}>
                      <div>
                        {promo && <span style={{ display: 'block', fontSize: 11, color: '#94a3b8', textDecoration: 'line-through' }}>S/ {precioAntes}</span>}
                        <span style={{ fontSize: 19, fontWeight: 800, color: '#0056b3' }}>S/ {precioActual.toFixed(2)}</span>
                      </div>
                      <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 8px', borderRadius: 999, backgroundColor: prod.stock > 0 ? '#dcfce7' : '#fee2e2', color: prod.stock > 0 ? '#166534' : '#991b1b' }}>
                        {prod.stock > 0 ? `${prod.stock} unid.` : 'Agotado'}
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                      <button onClick={() => abrirDetalle(prod)} style={{ padding: '9px 11px', borderRadius: 8, border: '1px solid #cbd5e1', backgroundColor: '#fff', color: '#334155', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>
                        Detalle
                      </button>
                      <button
                        disabled={prod.stock === 0}
                        onClick={() => agregarAlCarrito(prod)}
                        style={{ flex: 1, padding: '9px', borderRadius: 8, border: 'none', backgroundColor: prod.stock > 0 ? '#0056b3' : '#94a3b8', color: '#fff', fontWeight: 600, fontSize: 13, cursor: prod.stock > 0 ? 'pointer' : 'not-allowed' }}
                      >
                        {prod.stock > 0 ? '+ Añadir' : 'Sin stock'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* SISTEMA DE RECOMENDACIÓN DE PRODUCTOS */}
        {productosRecomendados.length > 0 && (
          <section style={{ marginTop: 40, backgroundColor: '#ffffff', padding: 20, borderRadius: 12, border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
              <div>
                <span style={{ fontSize: 11, fontWeight: 700, color: '#0056b3', textTransform: 'uppercase', letterSpacing: 1 }}>Motor de Recomendación Inteligente</span>
                <h2 style={{ margin: '2px 0 0', fontSize: 20, color: '#0f172a' }}>Recomendados para ti</h2>
              </div>
              <span style={{ fontSize: 12, color: '#64748b' }}>Basado en tu actividad e intereses de lectura</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
              {productosRecomendados.map((rec) => (
                <div key={rec.id} onClick={() => abrirDetalle(rec)} style={{ display: 'flex', gap: 10, padding: 10, borderRadius: 8, border: '1px solid #f1f5f9', backgroundColor: '#f8fafc', cursor: 'pointer', alignItems: 'center' }}>
                  <img src={generarPortadaLibro(rec)} alt={obtenerTitulo(rec)} style={{ width: 52, height: 72, objectFit: 'cover', borderRadius: 6 }} />
                  <div style={{ flex: 1 }}>
                    <span style={{ fontSize: 10, fontWeight: 700, color: '#0056b3', textTransform: 'uppercase' }}>{obtenerCategoriaNombre(rec)}</span>
                    <strong style={{ display: 'block', fontSize: 13, color: '#0f172a', margin: '2px 0' }}>{obtenerTitulo(rec)}</strong>
                    <span style={{ fontSize: 13, fontWeight: 800, color: '#0056b3' }}>S/ {Number(rec.precio).toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* FOOTER CON INDICADOR DE ANALÍTICA DE SESIÓN */}
      <footer style={{ backgroundColor: '#1e293b', color: '#cbd5e1', marginTop: 40, padding: '24px 16px' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, fontSize: 12 }}>
          <div>© 2026 BOOKVERCE E-Commerce — Arquitectura Django REST & React</div>
          <div style={{ backgroundColor: '#0f172a', padding: '6px 12px', borderRadius: 6, color: '#94a3b8' }}>
            Analítica de Sesión: <strong>{analitica.productosVistos}</strong> vistas • <strong>{analitica.busquedasRealizadas}</strong> búsquedas • <strong>{analitica.agregadosCarrito}</strong> añadidos al carrito
          </div>
        </div>
      </footer>

      {/* MODAL DETALLE + RECOMENDACIONES RELACIONADAS */}
      {productoDetalle && (
        <div onClick={() => setProductoDetalle(null)} style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15,23,42,0.65)', zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 14, overflowY: 'auto' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ backgroundColor: '#fff', borderRadius: 14, maxWidth: 760, width: '100%', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.25)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
              <img src={generarPortadaLibro(productoDetalle)} alt={obtenerTitulo(productoDetalle)} style={{ width: '100%', height: '100%', minHeight: 340, maxHeight: 430, objectFit: 'cover' }} />
              <div style={{ padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#0056b3', textTransform: 'uppercase' }}>{obtenerCategoriaNombre(productoDetalle)}</span>
                    <button onClick={() => setProductoDetalle(null)} style={{ border: 'none', background: 'transparent', fontSize: 20, cursor: 'pointer', color: '#64748b' }}>✕</button>
                  </div>
                  <h2 style={{ margin: '8px 0 4px', fontSize: 22, fontWeight: 800, color: '#0f172a' }}>{obtenerTitulo(productoDetalle)}</h2>
                  <p style={{ margin: '0 0 12px', fontSize: 14, color: '#64748b' }}>Autor: <strong style={{ color: '#1e293b' }}>{obtenerAutor(productoDetalle)}</strong></p>
                  <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: 10, marginBottom: 12 }}>
                    <span style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#334155', marginBottom: 4, textTransform: 'uppercase' }}>Sinopsis</span>
                    <p style={{ margin: 0, fontSize: 13.5, color: '#475569', lineHeight: 1.55 }}>{obtenerDescripcion(productoDetalle)}</p>
                  </div>
                </div>
                <div>
                  <div style={{ marginBottom: 10, padding: '10px 14px', backgroundColor: '#f1f5f9', borderRadius: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 23, fontWeight: 800, color: '#0056b3' }}>S/ {Number(productoDetalle.precio).toFixed(2)}</span>
                    <span style={{ fontSize: 13, color: productoDetalle.stock > 0 ? '#166534' : '#b91c1c', fontWeight: 700 }}>
                      {productoDetalle.stock > 0 ? `Stock: ${productoDetalle.stock} unid.` : 'Agotado'}
                    </span>
                  </div>
                  <button
                    disabled={productoDetalle.stock === 0}
                    onClick={() => { agregarAlCarrito(productoDetalle); setProductoDetalle(null); }}
                    style={{ width: '100%', padding: 12, backgroundColor: productoDetalle.stock > 0 ? '#0056b3' : '#94a3b8', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 700, cursor: productoDetalle.stock > 0 ? 'pointer' : 'not-allowed' }}
                  >
                    {productoDetalle.stock > 0 ? 'Agregar al carrito de compras' : 'Sin stock disponible'}
                  </button>
                </div>
              </div>
            </div>

            {recomendadosModal.length > 0 && (
              <div style={{ backgroundColor: '#f8fafc', padding: '12px 22px', borderTop: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>También te podría interesar en {obtenerCategoriaNombre(productoDetalle)}:</span>
                <div style={{ display: 'flex', gap: 10, marginTop: 8, flexWrap: 'wrap' }}>
                  {recomendadosModal.map((rel) => (
                    <button key={rel.id} onClick={() => abrirDetalle(rel)} style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid #cbd5e1', backgroundColor: '#fff', fontSize: 12, cursor: 'pointer' }}>
                      {obtenerTitulo(rel)} — <strong>S/ {Number(rel.precio).toFixed(2)}</strong>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CARRITO LATERAL CON CUPÓN Y BARRA DE ENVÍO GRATIS */}
      {carritoAbierto && (
        <div
          onClick={() => setCarritoAbierto(false)}
          style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15,23,42,0.55)', zIndex: 50, display: 'flex', justifyContent: 'flex-end' }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 410,
              maxWidth: '100%',
              backgroundColor: '#fff',
              height: '100dvh',
              maxHeight: '100vh',
              boxSizing: 'border-box',
              padding: '16px 20px 24px',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e2e8f0', paddingBottom: 10, flexShrink: 0 }}>
              <h2 style={{ margin: 0, fontSize: 18 }}>Carrito ({totalItems})</h2>
              <button onClick={() => setCarritoAbierto(false)} style={{ border: 'none', background: 'transparent', fontSize: 20, cursor: 'pointer' }}>✕</button>
            </div>

            {carrito.length > 0 && (
              <div style={{ backgroundColor: '#eff6ff', padding: '8px 12px', borderRadius: 8, marginTop: 10, fontSize: 12, color: '#1e40af', flexShrink: 0 }}>
                {faltaEnvioGratis === 0
                  ? '¡Felicidades! Tienes ENVÍO GRATIS en este pedido.'
                  : `Agrega S/ ${faltaEnvioGratis.toFixed(2)} más para obtener ENVÍO GRATIS.`}
              </div>
            )}

            <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', marginTop: 10, paddingRight: 4 }}>
              {carrito.length === 0 ? (
                <p style={{ color: '#64748b', textAlign: 'center', marginTop: 40 }}>Tu carrito está vacío.</p>
              ) : (
                carrito.map((item) => (
                  <div key={item.id} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}>
                    <img src={generarPortadaLibro(item)} alt={obtenerTitulo(item)} style={{ width: 44, height: 62, objectFit: 'cover', borderRadius: 4 }} />
                    <div style={{ flex: 1 }}>
                      <strong style={{ display: 'block', fontSize: 13 }}>{obtenerTitulo(item)}</strong>
                      <span style={{ fontSize: 12, color: '#0056b3', fontWeight: 700 }}>S/ {(Number(item.precio) * item.cantidad).toFixed(2)}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <button onClick={() => cambiarCantidad(item.id, -1)} style={{ width: 24, height: 24, borderRadius: 4, border: '1px solid #cbd5e1', background: '#fff', cursor: 'pointer' }}>-</button>
                      <span style={{ fontSize: 13, fontWeight: 600 }}>{item.cantidad}</span>
                      <button onClick={() => cambiarCantidad(item.id, 1)} style={{ width: 24, height: 24, borderRadius: 4, border: '1px solid #cbd5e1', background: '#fff', cursor: 'pointer' }}>+</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {carrito.length > 0 && (
              <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: 12, flexShrink: 0, backgroundColor: '#fff' }}>
                <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
                  <input
                    type="text"
                    placeholder="Cupón (ej. BOOK10)"
                    value={codigoCupon}
                    onChange={(e) => setCodigoCupon(e.target.value)}
                    style={{ flex: 1, padding: '7px 10px', borderRadius: 6, border: '1px solid #cbd5e1', fontSize: 12 }}
                  />
                  <button type="button" onClick={aplicarCupon} style={{ padding: '7px 12px', borderRadius: 6, border: 'none', backgroundColor: '#334155', color: '#fff', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
                    Aplicar
                  </button>
                </div>
                {mensajeCupon && <p style={{ margin: '0 0 8px', fontSize: 11, color: descuentoAplicado > 0 ? '#166534' : '#b91c1c' }}>{mensajeCupon}</p>}

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                  <span>Subtotal:</span><span>S/ {subtotal.toFixed(2)}</span>
                </div>
                {montoDescuento > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4, color: '#166534' }}>
                    <span>Descuento (10%):</span><span>- S/ {montoDescuento.toFixed(2)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 8 }}>
                  <span>Envío:</span><span>{envio === 0 ? 'GRATIS' : `S/ ${envio.toFixed(2)}`}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 17, fontWeight: 800, marginBottom: 12, paddingTop: 6, borderTop: '1px dashed #cbd5e1' }}>
                  <span>Total:</span><span style={{ color: '#0056b3' }}>S/ {totalPagar.toFixed(2)}</span>
                </div>
                <button
                  onClick={() => setCheckoutAbierto(true)}
                  style={{ width: '100%', padding: '13px 16px', backgroundColor: '#0056b3', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 700, fontSize: 15, cursor: 'pointer', display: 'block' }}
                >
                  Proceder al Pago
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL DE CHECKOUT */}
      {checkoutAbierto && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15,23,42,0.6)', zIndex: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
          <form onSubmit={confirmarCompra} style={{ backgroundColor: '#fff', borderRadius: 12, padding: 22, width: '100%', maxWidth: 440 }}>
            <h2 style={{ marginTop: 0, color: '#0056b3', fontSize: 19 }}>Finalizar Compra — BOOKVERCE</h2>
            <label style={{ display: 'block', marginBottom: 8, fontSize: 13, fontWeight: 600 }}>
              Nombre completo
              <input required value={cliente.nombre} onChange={(e) => setCliente({ ...cliente, nombre: e.target.value })} style={{ width: '100%', padding: 8, marginTop: 4, borderRadius: 6, border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 8 }}>
              <label style={{ fontSize: 13, fontWeight: 600 }}>
                Correo
                <input type="email" required value={cliente.email} onChange={(e) => setCliente({ ...cliente, email: e.target.value })} style={{ width: '100%', padding: 8, marginTop: 4, borderRadius: 6, border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
              </label>
              <label style={{ fontSize: 13, fontWeight: 600 }}>
                Teléfono
                <input required value={cliente.telefono} onChange={(e) => setCliente({ ...cliente, telefono: e.target.value })} style={{ width: '100%', padding: 8, marginTop: 4, borderRadius: 6, border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
              </label>
            </div>
            <label style={{ display: 'block', marginBottom: 8, fontSize: 13, fontWeight: 600 }}>
              Dirección de entrega
              <input required value={cliente.direccion} onChange={(e) => setCliente({ ...cliente, direccion: e.target.value })} style={{ width: '100%', padding: 8, marginTop: 4, borderRadius: 6, border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
            </label>
            <label style={{ display: 'block', marginBottom: 14, fontSize: 13, fontWeight: 600 }}>
              Método de pago
              <select value={cliente.metodo} onChange={(e) => setCliente({ ...cliente, metodo: e.target.value })} style={{ width: '100%', padding: 8, marginTop: 4, borderRadius: 6, border: '1px solid #cbd5e1' }}>
                <option>Tarjeta de Crédito / Débito</option>
                <option>Yape / Plin</option>
                <option>Transferencia Bancaria</option>
              </select>
            </label>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button type="button" onClick={() => setCheckoutAbierto(false)} style={{ padding: '9px 14px', borderRadius: 6, border: '1px solid #cbd5e1', background: '#fff', cursor: 'pointer' }}>Cancelar</button>
              <button type="submit" style={{ padding: '9px 16px', backgroundColor: '#0056b3', color: '#fff', border: 'none', borderRadius: 6, fontWeight: 700, cursor: 'pointer' }}>
                Confirmar (S/ {totalPagar.toFixed(2)})
              </button>
            </div>
          </form>
        </div>
      )}

      {/* COMPROBANTE DE COMPRA */}
      {comprobante && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15,23,42,0.6)', zIndex: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
          <div style={{ backgroundColor: '#fff', borderRadius: 12, padding: 22, width: '100%', maxWidth: 420, borderTop: '5px solid #16a34a' }}>
            <h3 style={{ margin: '0 0 6px', color: '#166534' }}>¡Orden Confirmada!</h3>
            <p style={{ margin: '0 0 12px', fontSize: 13, color: '#64748b' }}>Pedido: <strong>{comprobante.codigo}</strong> — {comprobante.fecha}</p>
            <div style={{ fontSize: 13, backgroundColor: '#f8fafc', padding: 10, borderRadius: 8, marginBottom: 12 }}>
              <div><strong>Cliente:</strong> {comprobante.cliente.nombre}</div>
              <div><strong>Dirección:</strong> {comprobante.cliente.direccion}</div>
              <div><strong>Pago:</strong> {comprobante.cliente.metodo}</div>
            </div>
            <div style={{ fontSize: 13, marginBottom: 12 }}>
              {comprobante.items.map((it) => (
                <div key={it.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0' }}>
                  <span>{it.cantidad}x {obtenerTitulo(it)}</span>
                  <span>S/ {(Number(it.precio) * it.cantidad).toFixed(2)}</span>
                </div>
              ))}
              {comprobante.descuento > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#166534' }}>
                  <span>Descuento cupón:</span><span>- S/ {comprobante.descuento.toFixed(2)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 15, marginTop: 8, paddingTop: 8, borderTop: '1px solid #e2e8f0' }}>
                <span>Total Pagado:</span><span style={{ color: '#0056b3' }}>S/ {comprobante.total.toFixed(2)}</span>
              </div>
            </div>
            <button onClick={() => setComprobante(null)} style={{ width: '100%', padding: 10, backgroundColor: '#0056b3', color: '#fff', border: 'none', borderRadius: 6, fontWeight: 700, cursor: 'pointer' }}>
              Seguir comprando
            </button>
          </div>
        </div>
      )}
    </div>
  );
}