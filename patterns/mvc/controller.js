// Controlador: coordina modelo y vista
const Model = require('./model');
const View = require('./view');

const model = new Model();
const view = new View();

model.add('Tarea 1');
model.add('Tarea 2');

view.render(model.getAll());
