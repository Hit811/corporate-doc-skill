const { Paragraph, TextRun } = require('docx');

class BulletList {
  static create(text, numbering = { reference: "bullets", level: 0 }) {
    return new Paragraph({
      numbering,
      children: [new TextRun({ text, size: 22, color: '1E293B' })],
      spacing: { after: 100 }
    });
  }
}

module.exports = BulletList;
