import amqp from 'amqplib';
import { HELLO_QUEUE } from './constants.js';

// Connect to RabbitMQ and create a channel for communication
export const connection = await amqp.connect('amqp://localhost');
export const channel = await connection.createChannel();

// Declare the queue for sending messages(If the queue does not exist, it will be created)
await channel.assertQueue(HELLO_QUEUE, {
  durable: true,
  arguments: {
    'x-queue-type': 'quorum',
  },
});
