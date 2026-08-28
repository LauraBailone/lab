// =====================================================================
// TARJETAS GLOBALES REUTILIZABLES
// Aparece en el menú de Sanity como "🃏 Tarjetas Globales"
// 
// ⚠️ IMPORTANTE: Estas tarjetas aparecen en MÚLTIPLES páginas del sitio.
// Al cambiar algo aquí, el cambio se verá en TODAS las páginas donde
// aparezcan estas tarjetas (Inicio, Detrás de LAB, Asesorías, etc.)
// =====================================================================

export default {
  name: 'tarjetasGlobales',
  title: '🃏 Tarjetas Globales Reutilizables',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  groups: [
    {
      name: 'asesorias',
      title: '🎯 Tarjetas de Asesorías (3 tarjetas)',
    },
    {
      name: 'metodo',
      title: '🔬 Tarjetas de Método LAB (2 tarjetas)',
    },
    {
      name: 'bioGlobal',
      title: '👩‍🍳 Bloque BIO (Quién Soy)',
    },
  ],
  fields: [

    // ============================================================
    // TARJETAS DE ASESORÍAS (aparecen en Inicio, Detrás de LAB)
    // ============================================================
    {
      name: 'avisoAsesorias',
      title: '⚠️ Acerca de estas tarjetas',
      type: 'string',
      readOnly: true,
      group: 'asesorias',
      initialValue: 'Estas 3 tarjetas aparecen en el INICIO y en la sección ASESORÍAS de la web. Modificá una y el cambio se verá en ambos lugares.',
    },
    {
      name: 'tarjetaAsesoria1',
      title: '🎯 Tarjeta 1 — Menús Estratégicos',
      type: 'object',
      group: 'asesorias',
      description: '📍 Aparece como primera tarjeta en el bloque de Asesorías en el Inicio y en la página de Asesorías.',
      fields: [
        {
          name: 'titulo',
          title: 'Título',
          type: 'string',
          description: 'Ejemplo: MENÚS ESTRATÉGICOS',
        },
        {
          name: 'subtitulo',
          title: 'Subtítulo',
          type: 'string',
          description: 'Ejemplo: Ingeniería de Menú, Pricing y Optimización de la Oferta Gastronómica',
        },
        {
          name: 'descripcion',
          title: 'Descripción',
          type: 'text',
          rows: 4,
          description: 'Texto descriptivo del servicio que aparece en la tarjeta.',
        },
        {
          name: 'imagen',
          title: 'Foto de la tarjeta',
          type: 'image',
          description: '📸 Imagen que aparece en la parte superior de esta tarjeta. Tamaño recomendado: 800x600 px.',
          options: { hotspot: true },
        },
      ],
    },
    {
      name: 'tarjetaAsesoria2',
      title: '💰 Tarjeta 2 — Rentabilidad y Gestión Financiera',
      type: 'object',
      group: 'asesorias',
      description: '📍 Aparece como segunda tarjeta en el bloque de Asesorías en el Inicio y en la página de Asesorías.',
      fields: [
        {
          name: 'titulo',
          title: 'Título',
          type: 'string',
          description: 'Ejemplo: RENTABILIDAD Y GESTIÓN FINANCIERA',
        },
        {
          name: 'subtitulo',
          title: 'Subtítulo',
          type: 'string',
          description: 'Ejemplo: Ordenamos tus números para que puedas tomar mejores decisiones',
        },
        {
          name: 'descripcion',
          title: 'Descripción',
          type: 'text',
          rows: 4,
        },
        {
          name: 'imagen',
          title: 'Foto de la tarjeta',
          type: 'image',
          description: '📸 Imagen que aparece en la parte superior de esta tarjeta. Tamaño recomendado: 800x600 px.',
          options: { hotspot: true },
        },
      ],
    },
    {
      name: 'tarjetaAsesoria3',
      title: '✨ Tarjeta 3 — Experiencias Gastronómicas',
      type: 'object',
      group: 'asesorias',
      description: '📍 Aparece como tercera tarjeta en el bloque de Asesorías en el Inicio y en la página de Asesorías.',
      fields: [
        {
          name: 'titulo',
          title: 'Título',
          type: 'string',
          description: 'Ejemplo: EXPERIENCIAS GASTRONÓMICAS',
        },
        {
          name: 'subtitulo',
          title: 'Subtítulo',
          type: 'string',
          description: 'Ejemplo: Diseño de experiencias memorables, identidad y hospitalidad',
        },
        {
          name: 'descripcion',
          title: 'Descripción',
          type: 'text',
          rows: 4,
        },
        {
          name: 'imagen',
          title: 'Foto de la tarjeta',
          type: 'image',
          description: '📸 Imagen que aparece en la parte superior de esta tarjeta. Tamaño recomendado: 800x600 px.',
          options: { hotspot: true },
        },
      ],
    },

    // ============================================================
    // TARJETAS DE MÉTODO LAB (aparecen en Inicio, Detrás de LAB)
    // ============================================================
    {
      name: 'avisoMetodo',
      title: '⚠️ Acerca de estas tarjetas',
      type: 'string',
      readOnly: true,
      group: 'metodo',
      initialValue: 'Estas 2 tarjetas aparecen en el INICIO y en la página DETRÁS DE LAB. Modificá una y el cambio se verá en ambos lugares.',
    },
    {
      name: 'tarjetaMetodo1',
      title: '🍽️ Tarjeta 1 — LAB GASTRONOMY CONSULTING',
      type: 'object',
      group: 'metodo',
      description: '📍 Aparece como primera tarjeta del bloque Método LAB en el Inicio y en Detrás de LAB.',
      fields: [
        {
          name: 'titulo',
          title: 'Título',
          type: 'string',
          description: 'Ejemplo: LAB GASTRONOMY CONSULTING',
        },
        {
          name: 'descripcion',
          title: 'Descripción',
          type: 'text',
          rows: 3,
          description: 'Breve descripción que aparece debajo del título.',
        },
        {
          name: 'imagen',
          title: 'Foto de la tarjeta',
          type: 'image',
          description: '📸 Imagen que aparece en la parte superior de esta tarjeta. Tamaño recomendado: 800x600 px.',
          options: { hotspot: true },
        },
      ],
    },
    {
      name: 'tarjetaMetodo2',
      title: '🌿 Tarjeta 2 — LAB CONSCIOUS HOSPITALITY',
      type: 'object',
      group: 'metodo',
      description: '📍 Aparece como segunda tarjeta del bloque Método LAB en el Inicio y en Detrás de LAB.',
      fields: [
        {
          name: 'titulo',
          title: 'Título',
          type: 'string',
          description: 'Ejemplo: LAB CONSCIOUS HOSPITALITY',
        },
        {
          name: 'descripcion',
          title: 'Descripción',
          type: 'text',
          rows: 3,
          description: 'Breve descripción que aparece debajo del título.',
        },
        {
          name: 'imagen',
          title: 'Foto de la tarjeta',
          type: 'image',
          description: '📸 Imagen que aparece en la parte superior de esta tarjeta. Tamaño recomendado: 800x600 px.',
          options: { hotspot: true },
        },
      ],
    },

    // ============================================================
    // BLOQUE BIO GLOBAL (aparece al final de Inicio y Asesorías)
    // ============================================================
    {
      name: 'avisoBio',
      title: '⚠️ Acerca de este bloque',
      type: 'string',
      readOnly: true,
      group: 'bioGlobal',
      initialValue: 'Este bloque de presentación personal aparece al final de la página INICIO y al final de ASESORÍAS. Es el mismo bloque en ambas páginas.',
    },
    {
      name: 'bioTitular',
      title: '✍️ Titular principal',
      type: 'string',
      group: 'bioGlobal',
      description: '📍 Texto grande que encabeza el bloque. Ejemplo: Soy Laura Bailone, chef y contadora especializada en gastronomía estratégica.',
    },
    {
      name: 'bioResumen',
      title: '📝 Texto de presentación',
      type: 'text',
      rows: 5,
      group: 'bioGlobal',
      description: '📍 Párrafo descriptivo debajo del titular. Máximo 3-4 líneas para que se vea bien en pantalla.',
    },
    {
      name: 'bioImagenPaisaje',
      title: '🖼️ Foto de fondo (apaisada / horizontal)',
      type: 'image',
      group: 'bioGlobal',
      description: '📍 Foto grande horizontal que aparece como fondo del bloque. Tamaño recomendado: 1400x700 px.',
      options: { hotspot: true },
    },
    {
      name: 'bioImagenPerfil',
      title: '👤 Foto retrato (vertical / perfil)',
      type: 'image',
      group: 'bioGlobal',
      description: '📍 Foto vertical que aparece superpuesta encima de la foto de fondo, generalmente un retrato. Tamaño recomendado: 500x700 px.',
      options: { hotspot: true },
    },
  ],
  preview: {
    prepare() {
      return { title: '🃏 Tarjetas Globales Reutilizables' };
    },
  },
};
