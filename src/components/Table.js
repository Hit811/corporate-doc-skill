const { Table, TableRow, TableCell, Paragraph, TextRun, WidthType, ShadingType, AlignmentType } = require('docx');

class DataTable {
  static create(rows, options = {}) {
    const {
      colors = { primary: '1A3C6E', white: 'FFFFFF', text: '1E293B', border: 'CBD5E1' },
      border = { style: require('docx').BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
      style = 'default',
      fontBase = 22
    } = options;

    return new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: { top: border, bottom: border, left: border, right: border },
      rows: rows.map((rowData, rowIndex) =>
        new TableRow({
          children: rowData.map((cellText, colIndex) => {
            const isHeader = rowIndex === 0;
            const bgColor = isHeader 
              ? colors.primary 
              : (style === 'striped' && rowIndex % 2 === 0 ? colors.light || 'F4F6F9' : colors.white);
            
            return new TableCell({
              shading: { fill: bgColor, type: ShadingType.CLEAR },
              borders: { top: border, bottom: border, left: border, right: border },
              margin: { top: 50, bottom: 50, left: 100, right: 100 },
              children: [new Paragraph({
                children: [new TextRun({
                  text: String(cellText),
                  bold: isHeader,
                  color: isHeader ? colors.white : colors.text,
                  size: fontBase
                })],
                alignment: AlignmentType.CENTER
              })]
            });
          })
        })
      )
    });
  }
}

module.exports = DataTable;
