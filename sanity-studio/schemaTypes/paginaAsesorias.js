// =====================================================================
// PÁGINA: ASESORÍAS (asesorias.html)
// Aparece en el menú de Sanity como "🎯 Página Asesorías"
//
// ⚠️ NOTA: Las 3 tarjetas de preview (las que también aparecen en
// el Inicio) se editan en "🃏 Tarjetas Globales Reutilizables".
// Aquí se edita el contenido detallado de cada servicio.
// =====================================================================

export default {
  name: 'paginaAsesorias',
  title: '🎯 Página Asesorías',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  groups: [
    { name: 'hero', title: '🖼️ Hero (Portada de la página)' },
    { name: 'intro', title: '💬 Introducción' },
    { name: 'servicios', title: '📋 Detalle de Servicios' },
    { name: 'brochure', title: '📄 Brochure Descargable' },
  ],
  fields: [

    // ============================================================
    // HERO
    // ============================================================
    {
      name: 'heroImagen',
      title: '🖼️ Foto de portada de Asesorías',
      type: 'image',
      group: 'hero',
      description: '📍 La foto que aparece como portada al entrar a la página de Asesorías. Tamaño recomendado: 1920x1080 px.',
      options: { hotspot: true },
    },
    {
      name: 'heroTitulo',
      title: '✍️ Título en la portada',
      type: 'string',
      group: 'hero',
      description: '📍 Texto superpuesto sobre la foto de portada. Ejemplo: CONSULTORÍA',
    },

    // ============================================================
    // INTRODUCCIÓN
    // ============================================================
    {
      name: 'introSubtitulo',
      title: '✍️ Subtítulo de introducción',
      type: 'string',
      group: 'intro',
      description: '📍 Primera línea del texto de introducción, en cursiva o resaltada. Ejemplo: Mi trabajo consiste en...',
    },
    {
      name: 'introTitulo',
      title: '✍️ Frase destacada de introducción',
      type: 'string',
      group: 'intro',
      description: '📍 Frase grande y destacada. Ejemplo: Un punto menos de Food Cost puede ser la diferencia entre cerrar o crecer.',
    },
    {
      name: 'inversionTexto',
      title: '💰 Texto explicativo de inversión',
      type: 'text',
      rows: 4,
      group: 'intro',
      description: '📍 Texto que aparece en la caja de "Inversión" al final de los servicios.',
    },

    // ============================================================
    // SERVICIOS DETALLADOS
    // ============================================================
    {
      name: 'avisoServicios',
      title: '⚠️ Cómo agregar o editar servicios',
      type: 'string',
      readOnly: true,
      group: 'servicios',
      initialValue: 'Podés agregar, editar o reordenar los servicios aquí. IMPORTANTE: el campo "Foto para tarjeta global" en cada servicio es la imagen que aparece también en el INICIO del sitio. Cada servicio que agregues aquí se mostrará en la página de Asesorías automáticamente.',
    },
    {
      name: 'servicios',
      title: '📋 Servicios de Asesoría',
      type: 'array',
      group: 'servicios',
      description: 'Cada elemento de esta lista es un servicio completo que aparece en la página de Asesorías.',
      of: [
        {
          type: 'object',
          name: 'servicio',
          title: 'Servicio',
          preview: {
            select: { title: 'titulo', subtitle: 'subtitulo' },
            prepare({ title, subtitle }) {
              return { title: title || 'Servicio sin título', subtitle: subtitle || '' };
            },
          },
          fields: [
            {
              name: 'subtitulo',
              title: 'Categoría / Subtítulo (texto pequeño)',
              type: 'string',
              description: '📍 Texto pequeño que aparece arriba del título. Ejemplo: CONTROL DE NÚMEROS',
            },
            {
              name: 'titulo',
              title: 'Nombre del Servicio (título grande)',
              type: 'string',
              description: '📍 Nombre principal del servicio en mayúsculas. Ejemplo: COSTOS Y MÉTRICAS FINANCIERAS',
            },
            {
              name: 'descripcion',
              title: 'Descripción del servicio',
              type: 'text',
              rows: 5,
              description: '📍 Párrafo que explica en qué consiste el servicio.',
            },
            {
              name: 'para',
              title: '✅ "PARA" — Ideal para estos negocios (uno por línea)',
              type: 'text',
              rows: 6,
              description: '📍 Escribí cada tipo de negocio en una línea separada. Ejemplo:\nrestaurantes\ncafeterías\nproyectos wellness',
            },
            {
              name: 'resultados',
              title: '🏆 Resultados esperados (uno por línea)',
              type: 'text',
              rows: 6,
              description: '📍 Escribí cada resultado en una línea separada. Ejemplo:\nMayor claridad financiera\nReducción de desperdicios',
            },
            {
              name: 'imagenTarjeta',
              title: '📸 Foto para la tarjeta global',
              type: 'image',
              description: '📍 Esta foto se muestra tanto en esta página como en el bloque de Asesorías en el INICIO del sitio.',
              options: { hotspot: true },
            },
          ],
        },
      ],
    },

    // ============================================================
    // BROCHURE PDF
    // ============================================================
    {
      name: 'brochurePdf',
      title: '📄 Brochure / PDF Descargable',
      type: 'file',
      group: 'brochure',
      description: '📍 Este PDF se puede descargar desde el botón "BROCHURE" en la página de Asesorías. Subí el archivo en formato PDF. El archivo anterior se reemplazará automáticamente.',
      options: {
        accept: 'application/pdf',
      },
    },
  ],
  preview: {
    prepare() {
      return { title: '🎯 Página Asesorías' };
    },
  },
};
