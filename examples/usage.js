/**
 * Ejemplo de uso del Corporate Document Skill
 */

const { createDocument, exporters } = require('../src');

async function main() {
  console.log('🚀 Generando documento de ejemplo...\n');

  const doc = createDocument({ theme: 'corporate' })
    .addHeader('Documento Empresarial')
    .addHeading('Reporte de Resultados Q1 2024')
    .addParagraph('Este documento presenta un resumen ejecutivo de los resultados obtenidos durante el primer trimestre del año fiscal.')
    .addBulletList([
      'Crecimiento de ingresos: +15% vs Q1 2023',
      'Nuevos clientes adquiridos: 247',
      'Satisfacción del cliente: 94%'
    ])
    .addHeading('Métricas Principales', 2)
    .addTable({
      headers: ['KPI', 'Q1 2023', 'Q1 2024', 'Δ'],
      rows: [
        ['Ingresos ($M)', '12.5', '14.4', '+15%'],
        ['Clientes Activos', '1,240', '1,487', '+20%'],
        ['NPS', '68', '74', '+6 pts']
      ],
      style: 'striped'
    })
    .addHeading('Flujo de Proceso', 2)
    .addFlow([
      { num: '1', title: 'Recolección', desc: 'Datos de fuentes internas y externas' },
      { num: '2', title: 'Validación', desc: 'Limpieza y verificación de calidad' },
      { num: '3', title: 'Análisis', desc: 'Procesamiento con modelos estadísticos' },
      { num: '4', title: 'Reporte', desc: 'Generación automática de insights' }
    ])
    .addFooter('Confidencial - Generado automáticamente');

  // Opción 1: Guardar en archivo local
  await doc.saveToFile('ejemplo_reporte.docx');
  console.log('✅ Documento guardado: ejemplo_reporte.docx');

  // Opción 2: Exportar como base64 (para API/web)
  const buffer = await doc.generateBuffer();
  const base64Result = exporters.base64(buffer);
  console.log(`📦 Base64 generado: ${base64Result.data.substring(0, 50)}... (${base64Result.data.length} chars)`);

  // Opción 3: Exportar a S3 (descomentar y configurar AWS)
  /*
  const s3Result = await doc.exportWith('s3', {
    bucket: 'mi-bucket-docs',
    key: `reportes/2024/q1-${Date.now()}.docx`
  });
  console.log('🌐 Subido a S3:', s3Result.url);
  */

  console.log('\n✨ ¡Documento generado exitosamente!');
}

// Ejecutar si es el archivo principal
if (require.main === module) {
  main().catch(console.error);
}

module.exports = { main };
