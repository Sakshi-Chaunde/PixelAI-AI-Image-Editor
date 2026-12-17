const CREDIT_COSTS = {
  WELCOME_BONUS: 20,
  'remove-background': 5,
  'remove-bg': 5,
  resize: 1,
  compress: 1,
  filter: 1,
  convert: 1,
};

const getOperationCost = (operationType) => {
  return CREDIT_COSTS[operationType] ?? 0;
};

module.exports = {
  CREDIT_COSTS,
  getOperationCost,
};
