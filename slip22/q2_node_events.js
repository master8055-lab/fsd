// Q2: Node.js event-driven application using EventEmitter
// Run: node q2_node_events.js
const EventEmitter = require('events');
const emitter      = new EventEmitter();

// Register event listeners
emitter.on('greet', function(name) {
  console.log('[Event: greet] Hello, ' + name + '!');
});

emitter.on('data_received', function(data) {
  console.log('[Event: data_received] Data received: ', data);
});

emitter.on('error', function(msg) {
  console.log('[Event: error] Error occurred: ' + msg);
});

emitter.on('done', function() {
  console.log('[Event: done] All tasks completed.');
});

// Main event loop - emit events
console.log('Starting event-driven application...');
emitter.emit('greet',         'World');
emitter.emit('data_received', { id: 1, value: 'NodeJS Events' });
emitter.emit('error',         'Connection timeout');
emitter.emit('done');