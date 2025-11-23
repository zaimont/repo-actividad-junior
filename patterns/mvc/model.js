// Modelo: maneja datos
class Model {
  constructor() {
    this.items = [];
  }
  add(item) { this.items.push(item); }
  getAll() { return this.items; }
}

module.exports = Model;
