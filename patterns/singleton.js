
class DatabaseConnection {
  constructor() {
    if (DatabaseConnection.instance) {
      return DatabaseConnection.instance;
    }
    this.connectionId = Math.random().toString(36).substring(2, 9);
    DatabaseConnection.instance = this;
  }

  query(sql) {
    console.log(`[DB ${this.connectionId}] Ejecutando: ${sql}`);
    return [];
  }
}

module.exports = DatabaseConnection;

if (require.main === module) {
  const A = new DatabaseConnection();
  const B = new DatabaseConnection();
  console.log('¿Misma instancia?', A === B); // true
  A.query('SELECT * FROM usuarios;');
}
