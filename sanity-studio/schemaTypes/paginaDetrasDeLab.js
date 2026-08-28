// =====================================================================
// PÁGINA: DETRÁS DE LAB — Quién Soy (quien-soy.html)
// Aparece en el menú de Sanity como "👩‍🍳 Detrás de LAB"
// =====================================================================

export default {
  name: 'paginaDetrasDeLab',
  title: '👩‍🍳 Detrás de LAB (Quién Soy)',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  groups: [
    { name: 'hero', title: '🖼️ Hero (Portada)' },
    { name: 'intro', title: '💬 Introducción' },
    { name: 'trayectoria', title: '📖 Trayectoria (3 Bloques)' },
    { name: 'final', title: '✨ Texto Destacado Final' },
  ],
  fields: [

    // ============================================================
    // HERO
    // ============================================================
    {
      name: 'heroTitulo',
      title: '✍️ Título de la página',
      type: 'string',
      group: 'hero',
      description: '📍 Texto grande que aparece en la portada. Ejemplo: DETRÁS DE LAB',
    },

    // ============================================================
    // INTRODUCCIÓN
    // ============================================================
    {
      name: 'intro',
      title: '📝 Texto de introducción (cursiva)',
      type: 'text',
      rows: 6,
      group: 'intro',
      description: '📍 El párrafo que aparece en cursiva al inicio de la sección "Quién Soy". Es tu presentación personal.',
    },

    // ============================================================
    // BLOQUES DE TRAYECTORIA
    // ============================================================
    {
      name: 'avisoTrayectoria',
      title: '⚠️ Cómo funcionan los bloques de trayectoria',
      type: 'string',
      readOnly: true,
      group: 'trayectoria',
      initialValue: 'Hay 3 bloques de trayectoria que se muestran uno debajo del otro en la página. Cada uno tiene un título, una descripción y una foto. Podés cambiar el texto y la foto de cada uno.',
    },
    {
      name: 'bloque1',
      title: '📌 Bloque 1 — Europa & Finanzas',
      type: 'object',
      group: 'trayectoria',
      description: '📍 El primer bloque de tu historia en la página Detrás de LAB.',
      fields: [
        {
          name: 'titulo',
          title: '✍️ Título del bloque',
          type: 'string',
          description: 'Ejemplo: Europa & Finanzas',
        },
        {
          name: 'descripcion',
          title: '📝 Descripción',
          type: 'text',
          rows: 5,
          description: 'El texto que explica esta etapa de tu trayectoria.',
        },
        {
          name: 'imagen',
          title: '📸 Foto de este bloque',
          type: 'image',
          description: 'Foto que acompaña el texto de este bloque. Tamaño recomendado: 800x600 px.',
          options: { hotspot: true },
        },
      ],
    },
    {
      name: 'bloque2',
      title: '📌 Bloque 2 — Wellness & Yoga',
      type: 'object',
      group: 'trayectoria',
      description: '📍 El segundo bloque de tu historia.',
      fields: [
        {
          name: 'titulo',
          title: '✍️ Título del bloque',
          type: 'string',
          description: 'Ejemplo: Wellness & Yoga',
        },
        {
          name: 'descripcion',
          title: '📝 Descripción',
          type: 'text',
          rows: 5,
        },
        {
          name: 'imagen',
          title: '📸 Foto de este bloque',
          type: 'image',
          description: 'Foto que acompaña el texto de este bloque.',
          options: { hotspot: true },
        },
      ],
    },
    {
      name: 'bloque3',
      title: '📌 Bloque 3 — Hospitalidad & Costa Rica',
      type: 'object',
      group: 'trayectoria',
      description: '📍 El tercer bloque de tu historia.',
      fields: [
        {
          name: 'titulo',
          title: '✍️ Título del bloque',
          type: 'string',
          description: 'Ejemplo: Hospitalidad & Costa Rica',
        },
        {
          name: 'descripcion',
          title: '📝 Descripción',
          type: 'text',
          rows: 5,
        },
        {
          name: 'imagen',
          title: '📸 Foto de este bloque',
          type: 'image',
          description: 'Foto que acompaña el texto de este bloque.',
          options: { hotspot: true },
        },
      ],
    },

    // ============================================================
    // TEXTO DESTACADO FINAL
    // ============================================================
    {
      name: 'destacadoFinal',
      title: '✨ Texto destacado final (en negrita)',
      type: 'text',
      rows: 5,
      group: 'final',
      description: '📍 El texto final que cierra la sección Quién Soy, generalmente en negrita o resaltado. Es tu mensaje de cierre más poderoso.',
    },
  ],
  preview: {
    prepare() {
      return { title: '👩‍🍳 Detrás de LAB (Quién Soy)' };
    },
  },
};
