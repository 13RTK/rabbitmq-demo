// Receiver
import { HELLO_QUEUE } from './constants.js';
import { channel } from './rabbitmq.helper.js';

console.log(
  ' [*] Waiting for messages in %s. To exit press CTRL+C',
  HELLO_QUEUE,
);
channel.consume(
  HELLO_QUEUE,
  function (msg) {
    console.log(' [x] Received %s', msg.content.toString());
  },
  {
    noAck: true,
  },
);
