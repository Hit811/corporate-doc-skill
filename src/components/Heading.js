const { Paragraph, TextRun, HeadingLevel } = require('docx');

class Heading {
  static create(text, options = {}) {
    const {
      level = 1,
      color = '1A3C6E',
      fontBase = 22,
      bold = true
    } = options;

    const headingLevels = {
      1: HeadingLevel.HEADING_1,
      2: HeadingLevel.HEADING_2,
      3: HeadingLevel.HEADING_3
    };

    return new Paragraph({
      heading: headingLevels[level] || HeadingLevel.HEADING_1,
      children: [new TextRun({ 
        text, 
        bold, 
        size: fontBase + (level === 1 ? 10 : level === 2 ? 5 : 0), 
        color 
      })]
    });
  }
}

module.exports = Heading;
