// Strategy - cambiar algoritmo en tiempo de ejecución

class Context {
  constructor(strategy) { this.strategy = strategy; }
  execute(a, b) { return this.strategy(a, b); }
}

const sumStrategy = (a, b) => a + b;
const multiplyStrategy = (a, b) => a * b;

// Uso:
if (require.main === module) {
  const ctx = new Context(sumStrategy);
  console.log('Suma:', ctx.execute(2,3)); // 5
  ctx.strategy = multiplyStrategy;
  console.log('Multiplicación:', ctx.execute(2,3)); // 6
}

module.exports = { Context, sumStrategy, multiplyStrategy };
