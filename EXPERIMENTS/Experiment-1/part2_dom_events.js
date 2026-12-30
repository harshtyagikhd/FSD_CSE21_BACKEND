import EventEmitter from 'events';

// Simulate DOM-like event handling (click & mouseover) using Node.js EventEmitter
class Button extends EventEmitter {
  click() {
    console.log('\nTriggering button click event...');
    this.emit('click', { target: 'Submit Button' });
  }

  mouseover() {
    console.log('\nTriggering button mouseover event...');
    this.emit('mouseover', { target: 'Submit Button' });
  }
}

const button = new Button();

button.on('click', (event) => {
  console.log(`Event Listener -> Button clicked! (target: ${event.target})`);
});

button.on('mouseover', (event) => {
  console.log(`Event Listener -> Mouse hovered over button! (target: ${event.target})`);
});

button.mouseover();
button.click();
