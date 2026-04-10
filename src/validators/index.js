/**
 * Validadores para datos de entrada
 */

const validateTableData = ({ headers, rows }) => {
  if (!Array.isArray(headers) || headers.length === 0) {
    throw new Error("Table headers must be a non-empty array");
  }
  if (!Array.isArray(rows)) {
    throw new Error("Table rows must be an array");
  }
  
  const expectedCols = headers.length;
  rows.forEach((row, i) => {
    if (!Array.isArray(row) || row.length !== expectedCols) {
      throw new Error(`Table row ${i + 1} must have ${expectedCols} columns`);
    }
  });
  return true;
};

const validateFlowSteps = (steps) => {
  if (!Array.isArray(steps) || steps.length === 0) {
    throw new Error("Flow steps must be a non-empty array");
  }
  steps.forEach((step, i) => {
    if (!step.title && !step.desc) {
      throw new Error(`Flow step ${i + 1} must have at least 'title' or 'desc'`);
    }
  });
  return true;
};

module.exports = {
  validateTableData,
  validateFlowSteps
};
