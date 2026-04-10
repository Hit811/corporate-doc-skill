/**
 * Corporate Document Skill
 * Generador de documentos Word con estilo empresarial
 * @module corporate-doc-skill
 */

const DocumentBuilder = require('./builders/DocumentBuilder');
const themes = require('./config/themes');
const exporters = require('./exporters');

/**
 * Factory principal para crear documentos
 * @param {Object} options - Configuración del documento
 * @param {string} options.theme - Tema a usar ('corporate', 'minimal', 'dark')
 * @param {Object} options.colors - Paleta de colores personalizada
 * @param {number} options.fontBase - Tamaño base de fuente (default: 22)
 * @returns {DocumentBuilder} Instancia del builder
 */
function createDocument(options = {}) {
  const theme = themes[options.theme] || themes.corporate;
  const config = {
    ...theme,
    colors: { ...theme.colors, ...(options.colors || {}) },
    fontBase: options.fontBase || 22
  };
  
  return new DocumentBuilder(config);
}

module.exports = {
  createDocument,
  DocumentBuilder,
  themes,
  exporters,
  // Re-exportar constantes útiles de docx para personalización avanzada
  AlignmentType: require('docx').AlignmentType,
  BorderStyle: require('docx').BorderStyle,
  ShadingType: require('docx').ShadingType
};
