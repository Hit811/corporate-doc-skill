---
name: generate-corporate-docx
description: "A skill to generate professional DOCX documents using the local corporate-doc-skill Node.js codebase. Use this whenever the user requests to create or export a Word document with tables, bullet lists, flowcharts, or structured headings."
---

# Generar Documentos Corporativos en Word (DOCX)

Este skill provee a Claude Code instrucciones sobre cómo utilizar el paquete local `corporate-doc-skill` para automatizar la creación de documentos Word (`.docx`).

## Cuándo usar este skill
- Cuando el usuario pida armar un documento Word, reporte de analítica, flujo corporativo, u otro reporte oficial en formato DOCX.
- Cuando necesites exportar datos o resúmenes del proyecto a un tipo de archivo descargable/compartible.

## Cómo usarlo

El paquete de generación de documentos se encuentra en este directorio. Deberás crear un script temporal en tu ambiente (por ejemplo `/tmp/generate_doc.js`) requiriendo el módulo `corporate-doc-skill` para generar el documento deseado.

### Ejemplo de Implementación (Playbook)

Puedes usar el punto de entrada de esta carpeta. Por ejemplo, escribe un script de Node así:

```javascript
// Asegúrate de modificar los paths según desde dónde estés ejecutando
const { createDocument } = require('/Users/yoshitateyama/Downloads/openmas/Skills/Documentos/corporate-doc-skill/src/index.js');

async function buildDoc() {
  const doc = createDocument({ theme: 'corporate' })
    .addHeader('Título Superior')
    .addHeading('Reporte Generado por Claude Code')
    .addParagraph('Este es un texto redactado analíticamente.')
    .addBulletList(['Punto 1', 'Punto 2', 'Punto 3'])
    .addTable({
      headers: ['Concepto', 'Valor'],
      rows: [['Ingresos', '$10K'], ['Egresos', '$5K']]
    })
    .addFooter('Confidencial');

  // Guardar a nivel sistema de archivos local
  await doc.saveToFile('reporte_claude.docx');
  console.log('✅ Documento creado con éxito.');
}

buildDoc().catch(console.error);
```

Luego ejecuta este script con Node usando tu terminal o entorno de comandos:  
`node /tmp/generate_doc.js`

### Temas Disponibles
- `corporate`: Azul profesional (ideal corporaciones)
- `minimal`: Tonos blancos, negros y grises
- `dark`: Tema oscuro

### Componentes Disponibles para el `Builder`
- `.addHeader(text)`
- `.addFooter(text)`
- `.addHeading(text, level)`
- `.addParagraph(text)`
- `.addBulletList(array_of_strings)`
- `.addTable({ headers: [], rows: [[]] })`
- `.addFlow([{ num, title, desc }])`
- `.saveToFile(path)`
- `.generateBuffer()` -> Devuelve un buffer si necesitas exportar a S3 o Base64.
