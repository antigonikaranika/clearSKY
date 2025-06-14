const amqp = require("amqplib");
const pool = require("../db");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const consumeUserEvents = async () => {
  const connection = await amqp.connect(process.env.RABBITMQ_URL);
  const channel = await connection.createChannel();
  const queue = "user.sync";

  await channel.assertQueue(queue, { durable: true });

  console.log("Waiting for user events...");

  channel.consume(queue, async (msg) => {
    if (msg !== null) {
      const content = JSON.parse(msg.content.toString());
      console.log("Received", content.event);

      if (content.event === "user_inserted") {
        const { user } = content.payload;

        const {
          id: id,
          full_name,
          username,
          password,
          email,
          reg_id,
          role_id,
          institution_id,
        } = user;

        const hashedPassword = await bcrypt.hash(password, 10);

        // INSERT into users table
        await pool.query(
          `INSERT INTO users (id, full_name, username, password, email, reg_id, role_id, institution_id)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            id,
            full_name,
            username,
            hashedPassword,
            email,
            reg_id,
            role_id,
            institution_id,
          ]
        );

        channel.ack(msg);
      } else if (content.event === "user_updated") {
        const { user } = content.payload;
        
        const {
          id: id,
          new_password,
        } = user;

        const new_hashedPassword = await bcrypt.hash(new_password, 10);
        // UPDATE users table

        await pool.query(
          `UPDATE users SET password = ? WHERE id = ?`,
          [new_hashedPassword, id]
        );

        channel.ack(msg);
      } else {
        channel.nack(msg);
      }
    }
  });
};

module.exports = consumeUserEvents;
