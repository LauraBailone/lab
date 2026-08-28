// =====================================================================
// PÁGINA: INICIO (index.html)
// Aparece en el menú de Sanity como "🏠 Página Inicio"
// =====================================================================

export default {
  name: 'paginaInicio',
  title: '🏠 Página Inicio',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  groups: [
    { name: 'hero', title: '🖼️ Hero (Portada Principal)' },
    { name: 'presentacion', title: '💬 Sección Presentación' },
  ],
  fields: [

    // ============================================================
    // HERO — Portada Principal
    // ============================================================
    {
      name: 'heroImagen',
      title: '🖼️ Foto de fondo de la portada',
      type: 'image',
      group: 'hero',
      description: '📍 Es la foto grande que ocupa toda la pantalla al entrar al sitio. Tamaño recomendado: 1920x1080 px o más grande.',
      options: { hotspot: true },
    },
    {
      name: 'heroTituloTop',
      title: '✍️ Texto superior del hero',
      type: 'string',
      group: 'hero',
      description: '📍 Primera línea de texto que aparece superpuesto sobre la foto de portada. Ejemplo: LAB Gastronomy Consulting',
    },
    {
      name: 'heroTituloBottom',
      title: '✍️ Texto inferior del hero',
      type: 'string',
      group: 'hero',
      description: '📍 Segunda línea de texto sobre la foto de portada. Ejemplo: Gastronomía estratégica',
    },
    {
      name: 'heroCita',
      title: '💬 Frase o cita destacada',
      type: 'text',
      rows: 2,
      group: 'hero',
      description: '📍 Frase que aparece en cursiva dentro del hero. Ejemplo: "Transformamos proyectos gastronómicos en negocios más ordenados, rentables y sostenibles."',
    },
    {
      name: 'heroBoton',
      title: '🔘 Texto del botón principal',
      type: 'string',
      group: 'hero',
      description: '📍 Es el texto del botón grande dentro de la portada. Ejemplo: SOLICITÁ TU DIAGNÓSTICO ESTRATÉGICO GRATUITO',
    },

    // ============================================================
    // SECCIÓN PRESENTACIÓN (la que dice "Impulsa tu negocio...")
    // ============================================================
    {
      name: 'presentacionScript',
      title: '✍️ Texto pequeño superior (script / subtítulo)',
      type: 'string',
      group: 'presentacion',
      description: '📍 Texto pequeño en cursiva que aparece arriba del párrafo descriptivo. Ejemplo: Impulsa tu negocio gastronómico',
    },
    {
      name: 'presentacionDescripcion',
      title: '📝 Párrafo descriptivo',
      type: 'text',
      rows: 5,
      group: 'presentacion',
      description: '📍 El texto largo que explica tu propuesta de valor, debajo del subtítulo en esta sección. Máximo 3-4 líneas.',
    },
    {
      name: 'presentacionBoton',
      title: '🔘 Texto del botón',
      type: 'string',
      group: 'presentacion',
      description: '📍 Texto del botón en esta sección. Ejemplo: CONOCE MI MÉTODO',
    },
    {
      name: 'presentacionImagen',
      title: '📸 Foto de la sección presentación',
      type: 'image',
      group: 'presentacion',
      description: '📍 Foto que acompaña el texto descriptivo en esta sección. Tamaño recomendado: 600x800 px.',
      options: { hotspot: true },
    },
  ],
  preview: {
    prepare() {
      return { title: '🏠 Página Inicio' };
    },
  },
};
