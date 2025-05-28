const amqp = require("amqplib");
require("dotenv").config();

let channel;

async function connectRabbitMQ() {
  const connection = await amqp.connect(process.env.RABBITMQ_URL);
  channel = await connection.createChannel();
  await channel.assertQueue("grades.sync", { durable: true });
  console.log("RabbitMQ channel established");
}

function publishGradeSyncMessage(eventType, grade) {
  if (!channel) {
    throw new Error("RabbitMQ channel is not initialized");
  }

  const message = JSON.stringify({
    event: eventType, // "grades_inserted" or "grades_updated"
    payload: { grade },
  });
  channel.sendToQueue("grades.sync", Buffer.from(message), {
    persistent: true,
  });
  console.log(`Event '${eventType}' sent to RabbitMQ`);
}

module.exports = {
  connectRabbitMQ,
  publishGradeSyncMessage,
};
