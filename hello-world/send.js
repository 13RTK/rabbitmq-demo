import { HELLO_QUEUE } from './constants.js';
import { channel, connection } from './rabbitmq.helper.js';

const msg = 'Hello World!';

channel.sendToQueue(HELLO_QUEUE, Buffer.from(msg));
console.log(' [x] Sent %s', msg);

setTimeout(function () {
  connection.close();
  process.exit(0);
}, 500);
