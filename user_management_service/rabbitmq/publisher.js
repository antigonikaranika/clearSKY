const amqp = require("amqplib");
// require("dotenv").config();

let channel;

async function connectUserPublisher() {
  const connection = await amqp.connect(process.env.RABBITMQ_URL);
  channel = await connection.createChannel();
  await channel.assertQueue("user.sync", { durable: true });
  console.log("RabbitMQ channel established");
}

function publishUserSyncMessage(eventType, user) {
  if (!channel) {
    throw new Error("RabbitMQ channel is not initialized");
  }

  const message = JSON.stringify({
    event: eventType, // "user_inserted" or "user_updated"
    payload: { user },
  });
  channel.sendToQueue("user.sync", Buffer.from(message), {
    persistent: true,
  });
  console.log(`Event '${eventType}' sent to RabbitMQ`);
}

module.exports = {
  connectUserPublisher,
  publishUserSyncMessage,
};
