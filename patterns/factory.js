// Factory Method - crea objetos sin acoplar al cliente a clases concretas

class Animal {
  speak() {}
}

class Dog extends Animal {
  speak() { console.log('Guau!'); }
}

class Cat extends Animal {
  speak() { console.log('Miau!'); }
}

class AnimalFactory {
  static create(type) {
    switch(type) {
      case 'dog': return new Dog();
      case 'cat': return new Cat();
      default: throw new Error('Tipo desconocido');
    }
  }
}

// Uso:
if (require.main === module) {
  const a = AnimalFactory.create('dog');
  const b = AnimalFactory.create('cat');
  a.speak(); // Guau!
  b.speak(); // Miau!
}

module.exports = { AnimalFactory, Dog, Cat };
