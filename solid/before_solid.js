// Ejemplo con mala práctica: una clase hace varias cosas
class Usuario {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  saveToDatabase() {
    console.log('Guardando en BD...');
    // Lógica de BD
  }

  validate() {
    if (!this.email.includes('@')) throw new Error('Email inválido');
  }

  sendWelcomeEmail() {
    console.log('Enviando email de bienvenida...');
    // Lógica de envío
  }
}

// Uso (malo)
const u = new Usuario('Ana', 'anaexample.com');
try {
  u.validate();
  u.saveToDatabase();
  u.sendWelcomeEmail();
} catch (e) {
  console.error('Error:', e.message);
}
