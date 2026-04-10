# 📄 Corporate Document Skill

> Skill reutilizable para generar documentos Word (.docx) con estilo empresarial profesional

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![npm version](https://badge.fury.io/js/corporate-doc-skill.svg)](https://badge.fury.io/js/corporate-doc-skill)

## ✨ Características

- 🎨 **Temas predefinidos**: corporate, minimal, dark
- 🧱 **Componentes modulares**: headings, párrafos, listas, tablas, flujos
- 🔌 **Exportación flexible**: filesystem, base64, AWS S3, streams
- ✅ **Validación de datos**: errores claros para debugging
- 🧪 **Testeado**: suite de tests con Jest
- 🗣️ **Ready para skills de voz**: integración con Alexa/Google Assistant

## 📦 Instalación

```bash
npm install corporate-doc-skill
# o
yarn add corporate-doc-skill
```

## 🚀 Uso Básico

```javascript
const { createDocument } = require('corporate-doc-skill');

async function generarReporte() {
  const doc = createDocument({ theme: 'corporate' })
    .addHeader('Mi Empresa')
    .addHeading('Reporte Mensual')
    .addParagraph('Resumen del periodo...')
    .addBulletList(['KPI 1: ✅', 'KPI 2: ⚠️'])
    .addTable({
      headers: ['Mes', 'Ventas'],
      rows: [['Ene', '$10K'], ['Feb', '$12K']]
    })
    .addFooter('Confidencial');

  await doc.saveToFile('reporte.docx');
}
```

## 🎨 Temas Disponibles

| Tema | Descripción |
|------|-------------|
| `corporate` | Azul profesional, ideal para empresas |
| `minimal` | Blanco y negro, limpio y moderno |
| `dark` | Tema oscuro para presentaciones |

## 🔌 Exporters

```javascript
const { exporters } = require('corporate-doc-skill');

// Base64 para APIs web
const result = exporters.base64(buffer);

// AWS S3
await doc.exportWith('s3', { 
  bucket: 'my-docs', 
  key: 'reports/jan.docx' 
});

// Stream para respuestas HTTP
const { stream, headers } = exporters.stream(buffer);
res.set(headers).send(stream);
```

## 🧪 Tests

```bash
npm test
```

## 🤝 Contribuir

1. Fork el repositorio
2. Crea tu feature branch: `git checkout -b feat/nueva-funcionalidad`
3. Commit tus cambios: `git commit -m 'feat: añade nueva funcionalidad'`
4. Push al branch: `git push origin feat/nueva-funcionalidad`
5. Abre un Pull Request

## 📄 Licencia

MIT © Angel Tateyama

---

> 💡 **Pro Tip**: Para usar en un skill de Alexa, combina este paquete con `ask-sdk-core` y sube los documentos generados a S3 para enviar enlaces de descarga al usuario.
