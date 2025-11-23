// Ejemplo DI: enviamos la dependencia desde afuera para facilitar testing y cambio
class Logger {
  log(msg) { console.log('[LOG]', msg); }
}

class Service {
  constructor(logger) {
    // No creamos Logger aquí, lo recibimos (inyección)
    this.logger = logger;
  }

  run() {
    this.logger.log('Servicio iniciado');
  }
}

// Uso:
if (require.main === module) {
  const logger = new Logger();
  const service = new Service(logger);
  service.run();
}

module.exports = { Logger, Service };
