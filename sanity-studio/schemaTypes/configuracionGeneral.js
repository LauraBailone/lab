// =====================================================================
// CONFIGURACIÓN GENERAL DEL SITIO
// Aparece en el menú de Sanity como "⚙️ Configuración General"
// Estos datos se aplican a TODAS las páginas del sitio.
// =====================================================================

export default {
  name: 'configuracionGeneral',
  title: '⚙️ Configuración General',
  type: 'document',
  __experimental_actions: ['update', 'publish'], // Solo una instancia, sin crear ni borrar
  fields: [
    // --- LOGO ---
    {
      name: 'logo',
      title: '🖼️ Logo del Sitio',
      type: 'image',
      description: '📍 Aparece en la barra de navegación y en el pie de página (footer). Tamaño recomendado: 200x80 px, fondo transparente.',
      options: { hotspot: true },
    },

    // --- REDES SOCIALES Y CONTACTO ---
    {
      name: 'whatsappLink',
      title: '📱 Enlace de WhatsApp',
      type: 'string',
      description: '📍 Es el link al que lleva el botón "CONTACTO" en toda la web. Ejemplo: https://wa.me/5493834925427',
    },
    {
      name: 'instagramLink',
      title: '📸 Enlace de Instagram',
      type: 'string',
      description: '📍 Aparece en el footer (pie de página). Ejemplo: https://www.instagram.com/laurabailone/',
    },
    {
      name: 'facebookLink',
      title: '👍 Enlace de Facebook',
      type: 'string',
      description: '📍 Aparece en el footer (pie de página). Ejemplo: https://www.facebook.com/laurabailone',
    },

    // --- TEXTOS GLOBALES ---
    {
      name: 'textoCta',
      title: '💬 Texto del Botón de Contacto',
      type: 'string',
      description: '📍 Es el texto que aparece en el botón verde/naranja principal en la barra de navegación y en las páginas. Ejemplo: CONTACTO',
    },
    {
      name: 'copyright',
      title: '📄 Texto de Copyright (pie de página)',
      type: 'string',
      description: '📍 Aparece al final de todas las páginas. Ejemplo: ©2026 LAB Gastronomy Advisory. Todos los derechos reservados',
    },
  ],
  preview: {
    prepare() {
      return { title: '⚙️ Configuración General del Sitio' };
    },
  },
};
