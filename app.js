import EventEmitter from 'events';

const emitter = new EventEmitter();

emitter.on('phone ringing', function (value) {
  console.log('PHONE RINGING FORM :', value);
});

emitter.emit('phone ringing', '09375008682');
