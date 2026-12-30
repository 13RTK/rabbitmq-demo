# Hello World in JavaScript

This project base on the tutorial of RabbitMQ official [docs](https://www.rabbitmq.com/tutorials/tutorial-one-javascript)

# How to run

- Install dependencies

```bash
pnpm i
```

- Start RabbitMQ server

```bash
docker run -d --name local-rabbitmq -p 5672:5672 rabbitmq:4-alpine

```

- Run receiver

```javascript
node ./receive.js
```

- Run sender

```javascript
node ./send.js
```
