// =====================================================================
// PÁGINA: MÉTODO LAB (metodo-lab.html)
// Aparece en el menú de Sanity como "🔬 Página Método LAB"
// =====================================================================

export default {
  name: 'paginaMetodo',
  title: '🔬 Página Método LAB',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  groups: [
    { name: 'hero', title: '🖼️ Hero (Portada)' },
    { name: 'filosofia', title: '💡 Filosofía L-A-B' },
    { name: 'gastronomy', title: '🍽️ Plan Gastronomy Consulting' },
    { name: 'hospitality', title: '🌿 Plan Conscious Hospitality' },
    { name: 'brochure', title: '📄 Brochure Descargable' },
  ],
  fields: [

    // ============================================================
    // HERO
    // ============================================================
    {
      name: 'heroImagen',
      title: '🖼️ Foto de portada del Método LAB',
      type: 'image',
      group: 'hero',
      description: '📍 La foto que aparece como portada al entrar a la página del Método LAB. Tamaño recomendado: 1920x1080 px.',
      options: { hotspot: true },
    },
    {
      name: 'heroDescripcion',
      title: '📝 Texto de presentación',
      type: 'text',
      rows: 4,
      group: 'hero',
      description: '📍 Párrafo que aparece debajo de la imagen de portada, explicando qué es el Método LAB.',
    },

    // ============================================================
    // FILOSOFÍA L-A-B
    // ============================================================
    {
      name: 'filosofiaL',
      title: '🔤 Letra L — Lead / Learn',
      type: 'object',
      group: 'filosofia',
      description: '📍 La primera letra del acrónimo L-A-B que aparece en la sección de filosofía.',
      fields: [
        { name: 'palabra', title: 'Palabra clave', type: 'string', description: 'Ejemplo: Lead / Learn' },
        { name: 'descripcion', title: 'Descripción', type: 'string', description: 'Ejemplo: Liderazgo, visión y aprendizaje estratégico' },
      ],
    },
    {
      name: 'filosofiaA',
      title: '🔤 Letra A — Align',
      type: 'object',
      group: 'filosofia',
      description: '📍 La segunda letra del acrónimo L-A-B.',
      fields: [
        { name: 'palabra', title: 'Palabra clave', type: 'string', description: 'Ejemplo: Align' },
        { name: 'descripcion', title: 'Descripción', type: 'string', description: 'Ejemplo: Administración, orden y rentabilidad' },
      ],
    },
    {
      name: 'filosofiaB',
      title: '🔤 Letra B — Build / Balance',
      type: 'object',
      group: 'filosofia',
      description: '📍 La tercera letra del acrónimo L-A-B.',
      fields: [
        { name: 'palabra', title: 'Palabra clave', type: 'string', description: 'Ejemplo: Build / Balance' },
        { name: 'descripcion', title: 'Descripción', type: 'string', description: 'Ejemplo: Bienestar, experiencia y crecimiento sostenible' },
      ],
    },

    // ============================================================
    // PLAN GASTRONOMY CONSULTING
    // ============================================================
    {
      name: 'gastronomyTitulo',
      title: '✍️ Nombre del plan',
      type: 'string',
      group: 'gastronomy',
      description: '📍 Ejemplo: LAB GASTRONOMY CONSULTING',
    },
    {
      name: 'gastronomySubtitulo',
      title: '✍️ Subtítulo del plan',
      type: 'string',
      group: 'gastronomy',
      description: '📍 Ejemplo: Estrategia, rentabilidad e identidad para negocios gastronómicos',
    },
    {
      name: 'gastronomyDescripcion',
      title: '📝 Descripción del plan',
      type: 'text',
      rows: 5,
      group: 'gastronomy',
      description: '📍 Párrafo que explica en qué consiste el plan Gastronomy Consulting.',
    },
    {
      name: 'gastronomyParaQuien',
      title: '🎯 Para quién es este plan (uno por línea)',
      type: 'text',
      rows: 8,
      group: 'gastronomy',
      description: '📍 Escribí cada tipo de negocio en una línea separada. Ejemplo:\nCafeterías\nRestaurantes\nWellness cafés',
    },
    {
      name: 'gastronomyFases',
      title: '📋 Qué trabajamos — Módulos del plan',
      type: 'array',
      group: 'gastronomy',
      description: '📍 Cada módulo o área de trabajo que incluye el plan.',
      of: [
        {
          type: 'object',
          name: 'fase',
          title: 'Módulo',
          preview: {
            select: { title: 'titulo' },
            prepare({ title }) {
              return { title: title || 'Módulo sin título' };
            },
          },
          fields: [
            { name: 'titulo', title: 'Nombre del módulo', type: 'string', description: 'Ejemplo: Costos, Rentabilidad y Métricas' },
            { name: 'descripcion', title: 'Descripción', type: 'text', rows: 4 },
            { name: 'objetivo', title: 'Objetivo', type: 'string', description: 'La frase "Objetivo:" que aparece destacada al final.' },
          ],
        },
      ],
    },
    {
      name: 'gastronomyDuracion',
      title: '⏱️ Duración del programa',
      type: 'string',
      group: 'gastronomy',
      description: '📍 Ejemplo: 4 semanas intensivas + 3 meses de acompañamiento',
    },
    {
      name: 'gastronomyResultados',
      title: '🏆 Resultados (uno por línea)',
      type: 'text',
      rows: 8,
      group: 'gastronomy',
      description: '📍 Escribí cada resultado en una línea separada.',
    },
    {
      name: 'gastronomyPrecio',
      title: '💰 Texto de precio o inversión',
      type: 'string',
      group: 'gastronomy',
      description: '📍 Ejemplo: Cotización personalizada a medida',
    },

    // ============================================================
    // PLAN CONSCIOUS HOSPITALITY
    // ============================================================
    {
      name: 'hospitalityTitulo',
      title: '✍️ Nombre del plan',
      type: 'string',
      group: 'hospitality',
      description: '📍 Ejemplo: LAB CONSCIOUS HOSPITALITY',
    },
    {
      name: 'hospitalitySubtitulo',
      title: '✍️ Subtítulo del plan',
      type: 'string',
      group: 'hospitality',
      description: '📍 Ejemplo: Estrategia para experiencias hoteleras',
    },
    {
      name: 'hospitalityDescripcion',
      title: '📝 Descripción del plan',
      type: 'text',
      rows: 5,
      group: 'hospitality',
      description: '📍 Párrafo que explica en qué consiste el plan de Hospitalidad.',
    },
    {
      name: 'hospitalityParaQuien',
      title: '🎯 Para quién es este plan (uno por línea)',
      type: 'text',
      rows: 8,
      group: 'hospitality',
      description: '📍 Escribí cada tipo de negocio en una línea separada. Ejemplo:\nHoteles boutique\nEco lodges\nEspacios de retiros',
    },
    {
      name: 'hospitalityFases',
      title: '📋 Qué trabajamos — Módulos del plan',
      type: 'array',
      group: 'hospitality',
      description: '📍 Cada módulo o área de trabajo que incluye el plan.',
      of: [
        {
          type: 'object',
          name: 'faseH',
          title: 'Módulo',
          preview: {
            select: { title: 'titulo' },
            prepare({ title }) {
              return { title: title || 'Módulo sin título' };
            },
          },
          fields: [
            { name: 'titulo', title: 'Nombre del módulo', type: 'string' },
            { name: 'descripcion', title: 'Descripción', type: 'text', rows: 4 },
            { name: 'objetivo', title: 'Objetivo', type: 'string' },
          ],
        },
      ],
    },
    {
      name: 'hospitalityDuracion',
      title: '⏱️ Duración del programa',
      type: 'string',
      group: 'hospitality',
      description: '📍 Ejemplo: Programa personalizado',
    },
    {
      name: 'hospitalityResultados',
      title: '🏆 Resultados (uno por línea)',
      type: 'text',
      rows: 8,
      group: 'hospitality',
    },
    {
      name: 'hospitalityPrecio',
      title: '💰 Texto de precio o inversión',
      type: 'string',
      group: 'hospitality',
      description: '📍 Ejemplo: Consultar',
    },

    // ============================================================
    // BROCHURE
    // ============================================================
    {
      name: 'brochurePdf',
      title: '📄 Brochure / PDF del Método LAB',
      type: 'file',
      group: 'brochure',
      description: '📍 Este PDF se puede descargar desde el botón "BROCHURE" en la página del Método LAB. Subí el archivo en formato PDF.',
      options: { accept: 'application/pdf' },
    },
  ],
  preview: {
    prepare() {
      return { title: '🔬 Página Método LAB' };
    },
  },
};
