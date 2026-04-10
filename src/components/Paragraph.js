const { Paragraph, TextRun, AlignmentType } = require('docx');

class BodyParagraph {
  static create(text, options = {}) {
    const {
      color = '1E293B',
      fontBase = 22,
      alignment = AlignmentType.JUSTIFIED,
      bold = false,
      italic = false
    } = options;

    return new Paragraph({
      children: [new TextRun({ 
        text, 
        size: fontBase, 
        color,
        bold,
        italic
      })],
      alignment,
      spacing: { after: 200 }
    });
  }
}

module.exports = BodyParagraph;
