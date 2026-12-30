// Visualize Node.js Event Loop execution order:
// Synchronous -> process.nextTick -> setTimeout(0) / setImmediate

console.log('1. Start (synchronous)');

setTimeout(() => {
  console.log('4. setTimeout callback (Timers phase)');
}, 0);

setImmediate(() => {
  console.log('5. setImmediate callback (Check phase)');
});

process.nextTick(() => {
  console.log('3. process.nextTick callback (Microtask - runs before timers/check)');
});

console.log('2. End (synchronous)');
