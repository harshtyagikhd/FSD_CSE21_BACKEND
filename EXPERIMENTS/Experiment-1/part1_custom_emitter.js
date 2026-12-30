import EventEmitter from 'events';

class MyEmitter extends EventEmitter {}
const emitter = new MyEmitter();

emitter.on('greet', (msg) => {
  console.log(`Hello ${msg}`);
});

emitter.on('exit', () => {
  console.log('Exiting the program...');
});

emitter.emit('greet', 'Harsh Tyagi (2500320100534, CSE-21) - Welcome to FSD Workshop!');
emitter.emit('exit');
