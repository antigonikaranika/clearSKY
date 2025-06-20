const amqp = require("amqplib");
// require("dotenv").config();

let channel;

async function connectRabbitMQ() {
  const connection = await amqp.connect(process.env.RABBITMQ_URL);
  channel = await connection.createChannel();

  // Set up fanout exchange
  await channel.assertExchange("grades_sync_exchange", "fanout", {
    durable: true,
  });
  console.log("RabbitMQ channel established with fanout exchange");
}

function publishGradeSyncMessage(eventType, grade) {
  if (!channel) {
    throw new Error("RabbitMQ channel is not initialized");
  }

  const message = JSON.stringify({
    event: eventType,
    payload: { grade },
  });

  // Publish to the fanout exchange (not to a queue)
  channel.publish("grades_sync_exchange", "", Buffer.from(message));
  console.log(`Event '${eventType}' sent to RabbitMQ exchange`);
}

module.exports = {
  connectRabbitMQ,
  publishGradeSyncMessage,
};
