import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'post',
  title: '📝 Artículo de Blog',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: '✍️ Título del artículo',
      type: 'string',
      description: '📍 El título principal del artículo. Ejemplo: Restaurantes que venden pero no ganan. (Mínimo 10 caracteres, máximo 120)',
      validation: Rule => Rule.required().min(10).max(120),
    }),
    defineField({
      name: 'slug',
      title: '🔗 URL del artículo (generada automáticamente)',
      description: '⚠️ Hacé clic en el botón "Generate" para generarla desde el título. NO la cambies una vez publicado el artículo, porque rompería los links existentes.',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: '📅 Fecha de publicación',
      type: 'datetime',
      description: '📍 La fecha en que querés que aparezca publicado el artículo. El artículo más reciente aparece primero en el blog y en el footer.',
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: 'categoria',
      title: '🏷️ Categoría',
      description: '📍 Categoría del artículo. Ejemplos: Gestión Financiera, Estrategia, Hospitality, Herramientas, Menús',
      type: 'string',
    }),
    defineField({
      name: 'extracto',
      title: '💬 Extracto / Resumen',
      description: '📍 Texto corto que aparece debajo del título en la lista del blog y en redes sociales al compartir. Máximo 200 caracteres — sé breve y llamativo.',
      type: 'text',
      rows: 3,
      validation: Rule => Rule.required().max(220),
    }),
    defineField({
      name: 'mainImage',
      title: '📸 Imagen de portada del artículo',
      type: 'image',
      description: '📍 La foto que aparece como portada de este artículo en el blog y en el Inicio. Tamaño recomendado: 1200x700 px.',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'body',
      title: '📄 Contenido del artículo',
      description: '📍 Escribí el artículo completo aquí. Podés usar los botones de formato para agregar títulos, negritas, imágenes y listas.',
      type: 'blockContent',
    }),
  ],

  preview: {
    select: {
      title: 'title',
      categoria: 'categoria',
      media: 'mainImage',
      fecha: 'publishedAt',
    },
    prepare({title, categoria, media, fecha}) {
      const date = fecha ? new Date(fecha).toLocaleDateString('es-ES') : 'Sin fecha'
      return {
        title: title || 'Artículo sin título',
        subtitle: `${categoria || 'Sin categoría'} • ${date}`,
        media,
      }
    },
  },
})
