import amqp from 'amqplib';
import { HELLO_QUEUE } from './constants.js';

export const connection = await amqp.connect('amqp://localhost');
export const channel = await connection.createChannel();

await channel.assertQueue(HELLO_QUEUE, {
  durable: true,
  arguments: {
    'x-queue-type': 'quorum',
  },
});
