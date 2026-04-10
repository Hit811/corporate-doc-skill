const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType, ShadingType, LevelFormat } = require("docx");
const _ = require('lodash');
const { validateTableData, validateFlowSteps } = require('../validators');

// Componentes
const Heading = require('../components/Heading');
const BodyParagraph = require('../components/Paragraph');
const BulletList = require('../components/BulletList');
const DataTable = require('../components/Table');
const FlowChart = require('../components/FlowChart');

class DocumentBuilder {
  constructor(config) {
    this.config = _.cloneDeep(config);
    this.border = { 
      style: BorderStyle.SINGLE, 
      size: 1, 
      color: config.colors.border 
    };
    this.sections = [];
    this.currentSection = { children: [], headers: null, footers: null };
    
    this._initDocument();
  }

  _initDocument() {
    this.docConfig = {
      numbering: {
        config: [{
          reference: "bullets",
          levels: [{ level: 0, format: LevelFormat.BULLET, text: "•" }]
        }]
      },
      styles: {
        paragraphStyles: [{
          id: "Heading1",
          run: { 
            size: this.config.fontBase + 10, 
            bold: true, 
            color: this.config.colors.primary 
          }
        }]
      }
    };
  }

  /**
   * Añadir encabezado del documento
   */
  addHeader(text, alignment = AlignmentType.RIGHT) {
    this.currentSection.headers = {
      default: new Header({
        children: [new Paragraph({
          children: [new TextRun({ text, size: 16, color: this.config.colors.secondary })],
          alignment
        })]
      })
    };
    return this;
  }

  /**
   * Añadir pie de página
   */
  addFooter(text, alignment = AlignmentType.CENTER) {
    this.currentSection.footers = {
      default: new Footer({
        children: [new Paragraph({
          children: [new TextRun({ text, size: 16, color: this.config.colors.accent })],
          alignment
        })]
      })
    };
    return this;
  }

  /**
   * Añadir título principal
   */
  addHeading(text, level = 1) {
    this.currentSection.children.push(
      Heading.create(text, { 
        level, 
        color: this.config.colors.primary,
        fontBase: this.config.fontBase 
      })
    );
    return this;
  }

  /**
   * Añadir párrafo de texto
   */
  addParagraph(text, options = {}) {
    this.currentSection.children.push(
      BodyParagraph.create(text, {
        ...options,
        color: options.color || this.config.colors.text,
        fontBase: this.config.fontBase,
        alignment: options.alignment || AlignmentType.JUSTIFIED
      })
    );
    return this;
  }

  /**
   * Añadir lista con viñetas
   */
  addBulletList(items) {
    if (!Array.isArray(items)) throw new Error('Bullet list items must be an array');
    items.forEach(text => {
      this.currentSection.children.push(
        BulletList.create(text, { reference: "bullets", level: 0 })
      );
    });
    return this;
  }

  /**
   * Añadir tabla de datos
   */
  addTable({ headers, rows, style = 'default' }) {
    validateTableData({ headers, rows });
    
    const tableData = [headers, ...rows];
    this.currentSection.children.push(
      DataTable.create(tableData, {
        colors: this.config.colors,
        border: this.border,
        style,
        fontBase: this.config.fontBase
      })
    );
    return this;
  }

  /**
   * Añadir diagrama de flujo simplificado (tabla visual)
   */
  addFlow(steps) {
    validateFlowSteps(steps);
    this.currentSection.children.push(
      FlowChart.create(steps, {
        colors: this.config.colors,
        border: this.border,
        fontBase: this.config.fontBase
      })
    );
    return this;
  }

  /**
   * Finalizar sección actual y añadir al documento
   */
  endSection() {
    const sectionConfig = {
      children: this.currentSection.children,
      properties: {}
    };
    
    if (this.currentSection.headers) {
      sectionConfig.headers = this.currentSection.headers;
    }
    if (this.currentSection.footers) {
      sectionConfig.footers = this.currentSection.footers;
    }
    
    this.sections.push(sectionConfig);
    // Reset para próxima sección
    this.currentSection = { children: [], headers: null, footers: null };
    return this;
  }

  /**
   * Generar buffer del documento
   */
  async generateBuffer() {
    // Asegurar que la sección actual se añada si tiene contenido
    if (this.currentSection.children.length > 0) {
      this.endSection();
    }
    const doc = new Document({
      ...this.docConfig,
      sections: this.sections
    });
    return await Packer.toBuffer(doc);
  }

  /**
   * Exportar directamente a archivo (filesystem)
   */
  async saveToFile(filename) {
    const fs = require('fs');
    const buffer = await this.generateBuffer();
    fs.writeFileSync(filename, buffer);
    return { success: true, filename, size: buffer.length };
  }

  /**
   * Exportar usando un exporter registrado
   */
  async exportWith(exporterName, options) {
    const exporters = require('../exporters');
    const exporter = exporters[exporterName];
    if (!exporter) throw new Error(`Exporter '${exporterName}' not found`);
    
    const buffer = await this.generateBuffer();
    return await exporter(buffer, options);
  }
}

module.exports = DocumentBuilder;
