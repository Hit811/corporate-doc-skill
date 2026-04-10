const Table = require('./Table');

class FlowChart {
  /**
   * Crea una tabla visual para representar pasos de un flujo
   * @param {Array} steps - Array de { num, title, desc }
   */
  static create(steps, options = {}) {
    const rows = [
      ["#", "Paso", "Descripción"],
      ...steps.map(s => [s.num || '', s.title || '', s.desc || ''])
    ];
    
    return Table.create(rows, {
      ...options,
      style: options.style || 'striped'
    });
  }
}

module.exports = FlowChart;
