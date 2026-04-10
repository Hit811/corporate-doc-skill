const { createDocument } = require('../src');

describe('Corporate Document Skill', () => {
  
  test('debe crear un documento con tema corporate', async () => {
    const doc = createDocument({ theme: 'corporate' });
    expect(doc).toBeDefined();
  });

  test('debe generar buffer válido', async () => {
    const doc = createDocument()
      .addHeader('Test Header')
      .addHeading('Título de Prueba')
      .addParagraph('Este es un párrafo de prueba.')
      .addFooter('Confidencial');
    
    const buffer = await doc.generateBuffer();
    expect(buffer).toBeInstanceOf(Buffer);
    expect(buffer.length).toBeGreaterThan(0);
  });

  test('debe añadir tabla correctamente', async () => {
    const doc = createDocument()
      .addTable({
        headers: ['Nombre', 'Valor'],
        rows: [['Item A', '100'], ['Item B', '200']]
      });
    
    const buffer = await doc.generateBuffer();
    expect(buffer).toBeInstanceOf(Buffer);
  });

  test('debe validar datos de tabla inválidos', () => {
    const doc = createDocument();
    expect(() => {
      doc.addTable({
        headers: ['Col1'],
        rows: [['A', 'B']] // Mismatch de columnas
      });
    }).toThrow();
  });

  test('debe soportar exportación a base64', async () => {
    const doc = createDocument().addHeading('Hola');
    const buffer = await doc.generateBuffer();
    const result = require('../src/exporters').base64(buffer);
    
    expect(result.success).toBe(true);
    expect(result.data).toMatch(/^[A-Za-z0-9+/]+=*$/);
  });

});
