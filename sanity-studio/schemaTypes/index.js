import blockContent from './blockContent'
import category from './category'
import post from './post'
import author from './author'
// ===================================================
// NUEVO SISTEMA DE SCHEMAS MODULAR POR SECCIÓN
// ===================================================
import siteSettings from './siteSettings'           // Legado (mantener para no romper datos existentes)
import configuracionGeneral from './configuracionGeneral'
import tarjetasGlobales from './tarjetasGlobales'
import paginaInicio from './paginaInicio'
import paginaAsesorias from './paginaAsesorias'
import paginaMetodo from './paginaMetodo'
import paginaHerramientas from './paginaHerramientas'
import paginaDetrasDeLab from './paginaDetrasDeLab'

export const schemaTypes = [
  // --- CONTENIDO DEL SITIO (ordenado por sección) ---
  paginaInicio,
  tarjetasGlobales,
  paginaAsesorias,
  paginaMetodo,
  paginaHerramientas,
  paginaDetrasDeLab,
  configuracionGeneral,
  // --- BLOG ---
  post,
  author,
  category,
  blockContent,
  // --- LEGADO (mantener para compatibilidad con datos existentes) ---
  siteSettings,
]
