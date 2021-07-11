export const getRandomBit = (sensibility = 0.5) =>
  Math.random() < sensibility ? 0 : 1;

export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      timeout = null;

      func(...args);
    };

    clearTimeout(timeout);

    timeout = setTimeout(later, wait);
  };
};
