/* ============================================================
   ASTRAL ✦ DATOS DEL CATÁLOGO
   Este es el ÚNICO archivo que hay que tocar para agregar diseños.
   La página arma sola las secciones, filtros, etiquetas "NUEVO" y contadores.

   ➊ AGREGAR UN DISEÑO (una línea, al final de PRODUCTOS):
        P('mi-diseno', 'Nombre que ve la gente', 'frases', { nuevo: true }),

      Busca estas 3 imágenes en la carpeta img/ (mismo nombre base):
        img/tee-mi-diseno.webp   → camiseta puesta (900×900, fondo crema)
        img/big-mi-diseno.webp   → la misma, grande (1500×1500)
        img/mi-diseno.webp       → el diseño solo, sin camiseta (opcional)
      Más fácil: correr  python agregar.py  (hace las imágenes y la línea sola).

   ➋ AGREGAR UNA SECCIÓN NUEVA (ej. "Mascotas"): una línea en CATEGORIAS.
      Aparece sola en el menú, los filtros y las tarjetas de arriba.

   ➌ QUITAR LA ETIQUETA "NUEVO": borrar  nuevo: true  de esa línea.
   ➍ PONER PRECIO a un diseño:  { precio: '$49.000' }
      Precio general de una sección: en CATEGORIAS, campo  precio.
   ============================================================ */

const MARCA = {
  nombre: 'ASTRAL',
  whatsapp: '573246045219',            // sin + ni espacios
  telefono: '324 604 5219',
  instagram: 'astral.camisetas',
  ciudad: 'Bogotá',
  saludo: 'Hola Astral ✦',
};

/* Las 3 prendas que rotan en la portada (ids de diseños). Si no existen, usa los primeros "nuevo". */
const HERO = ['par2n-juntos', 'nv-02', 'nv-05'];

/* Tallas y colores que se ofrecen al pedir (salen en la ventana de cada diseño) */
const TALLAS = ['Niño', 'S', 'M', 'L', 'XL'];
const TALLAS_BEBE = ['3 meses', '6 meses', '9 meses', '12 meses', '18 meses', '24 meses'];
const COLORES_CAMISETA = [
  ['Blanca', '#FFFFFF'], ['Negra', '#1B1B1F'], ['Vinotinto', '#6E1A2E'], ['Verde botella', '#0F4A33'],
  ['Azul noche', '#1B2350'], ['Roja', '#C8102E'], ['Gris', '#B9BCC2'],
];
const COLORES_BODY = [
  ['Blanco', '#FFFFFF'], ['Beige', '#E9DCC6'], ['Camel', '#C9A27E'], ['Negro', '#1B1B1F'], ['Rojo', '#C8102E'],
  ['Verde Antioquia', '#138A5A'], ['Gris claro', '#C9CCD1'], ['Azul rey', '#1F4FD1'], ['Azul cielo', '#9FD8F0'],
  ['Verde oliva', '#8A9A6B'], ['Amarillo claro', '#F7E98B'], ['Verde militar', '#4B5A3A'], ['Palo rosa', '#F2C9CF'],
  ['Azul oscuro', '#1B2350'], ['Lila', '#C9A8E8'], ['Barbie', '#EE5FAE'], ['Verde menta', '#A8E6CF'], ['Amarillo taxi', '#F6C21C'],
];

/* Precios de combos (se muestran en la sección que los usa). Vacío = no se muestra. */
const COMBOS_BEBE = [
  { nombre: 'Body de bebé', precio: '$35.000', nota: 'Cualquier estilo, color y talla. Personalizado.' },
  { nombre: 'Combo bebé + mamá o papá', precio: '$85.000', nota: 'Body del bebé + camiseta a juego. Ahorras $5.000.', destacado: true },
  { nombre: 'Combo familia', precio: '$135.000', nota: 'Body + camiseta de mamá + camiseta de papá. Ahorras $10.000.' },
];

/* ---------- SECCIONES ----------
   id        : nombre corto sin espacios (el mismo que pones en cada diseño)
   titulo    : cómo se ve
   lema      : frase corta debajo del título
   tipo      : 'camiseta' (normal) | 'bebe' (tallas de bebé + colores de body + combos)
   portada   : id de un diseño para la tarjeta de la sección (si no, usa el primero)
   precio    : texto opcional que se ve en el título, ej. 'Desde $49.000'
*/
const CATEGORIAS = [
  { id: 'parejas',   titulo: 'Parejas',           lema: 'Ella la oveja arisca, él el cordero manso. Dos estilos para escoger.',              portada: 'par2n-juntos' },
  { id: 'frases',    titulo: 'Frases',            lema: 'Humor colombiano para novenas, trasnochadas y guayabos.', portada: 'nv-01' },
  { id: 'mesa',      titulo: 'La mesa navideña',  lema: 'Buñuelo, natilla, tamal y guaro: la novena completa.',    portada: 'nv-07' },
  { id: 'colombia',  titulo: 'Colombia',          lema: 'Diciembre a lo colombiano: chivas, sombrero vueltiao y mucho sabor.', portada: 'christmas-in-colombia' },
  { id: 'insignias', titulo: 'Insignias',         lema: 'Personajes con estilo vintage que se roban la mirada.',   portada: 'nv-05' },
  { id: 'grinch',    titulo: 'Grinch',            lema: 'Para los que prefieren que los dejen en paz.',            portada: 'grinch-ocupado' },
  { id: 'bebes',     titulo: 'Bebés',             lema: 'Su primera Navidad, con su nombre. Bodies suavecitos.',   portada: 'estilo-1', tipo: 'bebe' },
];

/* ---------- DISEÑOS ----------
   P(id, nombre, seccion, opciones)
   opciones: nuevo:true · precio:'$..' · oscuro:true (el diseño solo se ve sobre fondo oscuro)
             top:true (sale arriba en «Los más vendidos»)
             estilo:'Texto chico bajo el nombre' (para separar estilos)
             combo:true (tarjeta ancha de combo) · img/grande/plano para rutas distintas
*/
const P = (id, nombre, cat, o = {}) => ({
  id, nombre, cat,
  img: `img/tee-${id}.webp`, grande: `img/big-${id}.webp`, plano: `img/${id}.webp`,
  ...o,
});

const PRODUCTOS = [
  /* ===== FRASES ===== */
  P('nv-01', 'Mi amor rico', 'frases', { nuevo: true }),
  P('nv-04', 'Rodolfo, no me juzgues', 'frases', { nuevo: true }),
  P('nv-08', 'Soy parchado', 'frases', { nuevo: true }),
  P('nv-09', 'Y yo sin plata', 'frases', { nuevo: true }),
  P('nv-11', '8 de diciembre', 'frases', { nuevo: true }),
  P('dic-01', 'Madrugar', 'frases'),
  P('dic-02', 'La máquina', 'frases'),
  P('dic-03', 'Vocabulario', 'frases'),
  P('dic-04', 'El trago', 'frases'),
  P('dic-05', 'Merry', 'frases'),
  P('dic-06', 'El juguito', 'frases'),
  P('dic-07', 'Bocadillo', 'frases'),
  P('dic-08', 'Garrapata', 'frases'),
  P('dic-09', 'El chiste', 'frases'),
  P('dic-10', 'El bus', 'frases'),
  P('dic-11', 'Fiscalía', 'frases'),
  P('dic-12', 'Talco', 'frases'),
  P('dic-13', 'Santa Lucía', 'frases'),
  P('dic-14', 'El piojo', 'frases'),
  P('dic-15', 'El ritmo', 'frases'),

  /* ===== LA MESA NAVIDEÑA ===== */
  P('nv-07', 'Me entamalo', 'mesa', { nuevo: true }),
  P('nv-06', 'Dieta el 7 de enero', 'mesa', { nuevo: true }),
  P('nv-10', 'Aquí se vino a lo que vino', 'mesa', { nuevo: true }),
  P('bunuelo-fruta', 'Mi fruta favorita', 'mesa'),
  P('bunuelo-natilla', 'Natilla, buñuelo y usted', 'mesa'),

  /* ===== INSIGNIAS ===== */
  P('nv-05', 'Llegó diciembre', 'insignias', { nuevo: true }),
  P('nv-02', 'De aquí somos', 'insignias', { nuevo: true, oscuro: true }),
  P('nv-03', 'Un burro para su pesebre', 'insignias', { nuevo: true, oscuro: true }),
  P('ins-oveja', 'Oveja arisca', 'insignias', { oscuro: true }),
  P('ins-angel', 'Un ángel', 'insignias'),
  P('ins-guaro', 'Aguardiente', 'insignias', { oscuro: true }),
  P('ins-nino', 'Niño Dios', 'insignias'),

  /* ===== PAREJAS =====
     Dos estilos: «Con actitud» (letras gruesas y holly) y «Tierno» (kawaii).
     El campo estilo sale como etiqueta en la tarjeta. */
  P('par2n-juntos', 'Combo pareja: oveja y cordero', 'parejas', { combo: true, top: true, precio: '$110.000', oscuro: true, estilo: 'Estilo con actitud' }),
  P('par2n-oveja', 'Yo, la oveja arisca', 'parejas', { top: true, oscuro: true, estilo: 'Estilo con actitud' }),
  P('par2n-cordero', 'Yo, el cordero manso', 'parejas', { top: true, oscuro: true, estilo: 'Estilo con actitud' }),
  P('par-juntos', 'Combo pareja: oveja y cordero', 'parejas', { combo: true, top: true, precio: '$110.000', estilo: 'Estilo tierno' }),
  P('par-oveja', 'Yo, la oveja arisca', 'parejas', { top: true, estilo: 'Estilo tierno' }),
  P('par-cordero', 'Yo, el cordero manso', 'parejas', { top: true, estilo: 'Estilo tierno' }),

  /* ===== GRINCH ===== */
  P('grinch-ocupado', 'Estoy ocupado', 'grinch', { oscuro: true }),
  P('grinch-dia', 'Mi día', 'grinch', { oscuro: true }),

  /* ===== BEBÉS (bodies) ===== */
  P('estilo-1', 'Mi primera Navidad', 'bebes', { precio: '$35.000', img: 'img/estilo-1.webp', grande: 'img/estilo-1.webp', plano: null, nota: 'El clásico, con arbolitos y el nombre del bebé.' }),
  P('estilo-2', 'Baby Claus', 'bebes', { precio: '$35.000', img: 'img/estilo-2.webp', grande: 'img/estilo-2.webp', plano: null, nota: 'Con el cinturón de Papá Noel.' }),
  P('estilo-3', 'El regalo más lindo', 'bebes', { precio: '$35.000', img: 'img/estilo-3.webp', grande: 'img/estilo-3.webp', plano: null, nota: '«Soy el regalo de Navidad más lindo de mi casa».' }),
  P('estilo-4', 'Desde la pancita', 'bebes', { precio: '$35.000', img: 'img/estilo-4.webp', grande: 'img/estilo-4.webp', plano: null, nota: 'Para sorprender a papá.' }),
  P('estilo-5', 'El buñuelo más chiquito', 'bebes', { precio: '$35.000', img: 'img/estilo-5.webp', grande: 'img/estilo-5.webp', plano: null, nota: 'El toque colombiano de Astral.' }),

  P('camiseta-decembrina', 'Camiseta decembrina', 'frases', { nuevo: true }),
  P('natilla-bunuelo-amor', 'Natilla, buñuelo y usted mi amor', 'frases', { nuevo: true }),
  P('stranger-drinks', 'Stranger Drinks', 'frases', { nuevo: true }),
  P('bunuelos-everybody', 'Buñuelos Everybody', 'mesa', { nuevo: true }),
  P('compromiso-natilla', 'Mi único compromiso es con la natilla', 'mesa', { nuevo: true }),
  P('bunuelo-season', 'Buñuelo Season', 'mesa', { nuevo: true }),
  P('natilla-season', 'Natilla Season', 'mesa', { nuevo: true }),
  P('christmas-in-colombia', 'Christmas in Colombia', 'colombia', { nuevo: true }),
  P('navidad-tierrita-magica', 'Navidad en la tierrita mágica', 'colombia', { nuevo: true }),
  P('navidad-colombiana', 'Navidad Colombiana', 'colombia', { nuevo: true }),
  P('en-colombia-huele', 'En Colombia la navidad huele a', 'colombia', { nuevo: true }),
  P('en-colombia-rosa', 'En Colombia (versión rosa)', 'colombia', { nuevo: true }),
  P('diciembre-mas-bonito', 'Diciembre se vive más bonito aquí', 'colombia', { nuevo: true }),
  /* ✦ AGREGAR NUEVOS DISEÑOS ARRIBA DE ESTA LÍNEA (los marcados nuevo:true salen primero solos) ✦ */
];
