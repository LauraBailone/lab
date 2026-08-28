// =====================================================================
// PÁGINA: HERRAMIENTAS LAB (herramientas-gestion.html)
// Aparece en el menú de Sanity como "🛠️ Herramientas LAB"
//
// ⚠️ IMPORTANTE: Cada herramienta tiene un link de pago de
// Mercado Pago y un link de Stripe (para pagos en USD).
// Cuando actualices un precio, también debés actualizar el link de pago.
// =====================================================================

export default {
  name: 'paginaHerramientas',
  title: '🛠️ Herramientas LAB',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  groups: [
    { name: 'hero', title: '🖼️ Hero (Portada)' },
    { name: 'productos', title: '📦 Herramientas y Planillas (con precios)' },
    { name: 'academia', title: '📚 Academia — Recetarios' },
  ],
  fields: [

    // ============================================================
    // HERO
    // ============================================================
    {
      name: 'heroImagen',
      title: '🖼️ Foto de portada de Herramientas',
      type: 'image',
      group: 'hero',
      description: '📍 La foto que aparece como portada en la página de Herramientas LAB.',
      options: { hotspot: true },
    },
    {
      name: 'heroTitulo',
      title: '✍️ Título de la página',
      type: 'string',
      group: 'hero',
      description: '📍 Ejemplo: HERRAMIENTAS DE GESTIÓN LAB™',
    },
    {
      name: 'heroDescripcion',
      title: '📝 Descripción de la sección',
      type: 'text',
      rows: 4,
      group: 'hero',
      description: '📍 Texto introductorio que explica para qué sirven las herramientas.',
    },

    // ============================================================
    // HERRAMIENTAS Y PLANILLAS
    // ============================================================
    {
      name: 'avisoHerramientas',
      title: '⚠️ Importante sobre los precios y links de pago',
      type: 'string',
      readOnly: true,
      group: 'productos',
      initialValue: 'Cuando cambies un precio, también debés actualizar el link de pago correspondiente (Mercado Pago para ARS y Stripe para USD). Si no sabés cómo obtener el link, consultá a tu desarrollador.',
    },
    {
      name: 'herramientas',
      title: '📦 Lista de Herramientas / Planillas',
      type: 'array',
      group: 'productos',
      description: 'Podés agregar, editar o reordenar las herramientas disponibles para la venta.',
      of: [
        {
          type: 'object',
          name: 'herramienta',
          title: 'Herramienta',
          preview: {
            select: { title: 'titulo', subtitle: 'subtitulo', media: 'imagen' },
            prepare({ title, subtitle, media }) {
              return { title: title || 'Sin título', subtitle: subtitle || '', media };
            },
          },
          fields: [
            {
              name: 'id',
              title: '🔑 ID interno (no cambiar)',
              type: 'string',
              description: '⚠️ Identificador técnico. NO lo cambies a menos que te lo indique tu desarrollador.',
              readOnly: false,
            },
            {
              name: 'titulo',
              title: '✍️ Nombre del producto',
              type: 'string',
              description: 'Ejemplo: LAB COST & MENU™',
            },
            {
              name: 'subtitulo',
              title: '✍️ Subtítulo del producto',
              type: 'string',
              description: 'Ejemplo: Ingeniería de Menú y Rentabilidad',
            },
            {
              name: 'resumen',
              title: '📝 Descripción corta',
              type: 'text',
              rows: 3,
              description: 'Texto breve que aparece en la tarjeta del producto. Máximo 2-3 líneas.',
            },
            {
              name: 'imagen',
              title: '📸 Foto del producto',
              type: 'image',
              description: 'Imagen que aparece en la tarjeta de esta herramienta. Tamaño recomendado: 800x600 px.',
              options: { hotspot: true },
            },
            {
              name: 'precioArs',
              title: '💵 Precio en Pesos Argentinos (ARS)',
              type: 'number',
              description: '⚠️ Solo el número, sin el signo $. Ejemplo: 15000',
            },
            {
              name: 'precioUsd',
              title: '💲 Precio en Dólares (USD)',
              type: 'number',
              description: '⚠️ Solo el número, sin el signo $. Ejemplo: 25',
            },
            {
              name: 'linkMercadoPago',
              title: '🛒 Link de pago — Mercado Pago (ARS)',
              type: 'string',
              description: '📍 Link completo de Mercado Pago para este producto. Ejemplo: https://mpago.la/2abc123',
            },
            {
              name: 'linkStripe',
              title: '🌎 Link de pago — Stripe (USD)',
              type: 'string',
              description: '📍 Link completo de Stripe para este producto. Ejemplo: https://buy.stripe.com/xyz123',
            },
          ],
        },
      ],
    },

    // ============================================================
    // ACADEMIA — RECETARIOS
    // ============================================================
    {
      name: 'academia',
      title: '📚 Recetarios y Academia',
      type: 'array',
      group: 'academia',
      description: 'Recetarios y materiales digitales disponibles para la venta.',
      of: [
        {
          type: 'object',
          name: 'recetario',
          title: 'Recetario',
          preview: {
            select: { title: 'titulo', media: 'imagen' },
            prepare({ title, media }) {
              return { title: title || 'Sin título', media };
            },
          },
          fields: [
            { name: 'id', title: '🔑 ID interno (no cambiar)', type: 'string' },
            { name: 'titulo', title: '✍️ Nombre del recetario', type: 'string' },
            { name: 'subtitulo', title: '✍️ Subtítulo', type: 'string' },
            { name: 'resumen', title: '📝 Descripción corta', type: 'text', rows: 3 },
            { name: 'imagen', title: '📸 Foto del recetario', type: 'image', options: { hotspot: true } },
            { name: 'precioArs', title: '💵 Precio ARS', type: 'number' },
            { name: 'precioUsd', title: '💲 Precio USD', type: 'number' },
            { name: 'linkMercadoPago', title: '🛒 Link Mercado Pago (ARS)', type: 'string' },
            { name: 'linkStripe', title: '🌎 Link Stripe (USD)', type: 'string' },
          ],
        },
      ],
    },
  ],
  preview: {
    prepare() {
      return { title: '🛠️ Herramientas LAB' };
    },
  },
};
