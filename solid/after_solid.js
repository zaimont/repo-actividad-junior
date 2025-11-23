// Separar responsabilidades (SRP) y usar DI
class Usuario {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }
}

class UsuarioValidator {
  validate(user) {
    if (!user.email.includes('@')) throw new Error('Email inválido');
  }
}

class UsuarioRepository {
  constructor(db) { this.db = db; }
  save(user) { this.db.query(`INSERT ...`); console.log('Guardado.'); }
}

class EmailService {
  sendWelcome(user) { console.log(`Email enviado a ${user.email}`); }
}

// Simular DB simple
class FakeDB { query(q) { console.log('Query ejecutada:', q); } }

// Uso:
const user = new Usuario('Ana', 'ana@example.com');
const validator = new UsuarioValidator();
const repo = new UsuarioRepository(new FakeDB());
const emailService = new EmailService();

try {
  validator.validate(user);
  repo.save(user);
  emailService.sendWelcome(user);
} catch (e) {
  console.error('Error:', e.message);
}
