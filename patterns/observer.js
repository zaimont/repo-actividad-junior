// Observer - un objeto notifica a varios observadores

class Subject {
  constructor() {
    this.observers = [];
  }
  subscribe(observer) { this.observers.push(observer); }
  unsubscribe(observer) { this.observers = this.observers.filter(o => o !== observer); }
  notify(data) { this.observers.forEach(o => o.update(data)); }
}

class Observer {
  constructor(name) { this.name = name; }
  update(data) { console.log(`${this.name} recibió:`, data); }
}


if (require.main === module) {
  const subject = new Subject();
  const o1 = new Observer('Observer1');
  const o2 = new Observer('Observer2');
  subject.subscribe(o1);
  subject.subscribe(o2);
  subject.notify({ msg: 'Evento 1' });
  subject.unsubscribe(o2);
  subject.notify({ msg: 'Evento 2' });
}

module.exports = { Subject, Observer };
