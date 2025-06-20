const amqp = require("amqplib");
const pool = require("../db");
// require("dotenv").config();

const consumeGradesEvents = async () => {
  const connection = await amqp.connect(process.env.RABBITMQ_URL);
  const channel = await connection.createChannel();

  await channel.assertExchange("grades_sync_exchange", "fanout", {
    durable: true,
  });

  // Anonymous exclusive queue
  const q = await channel.assertQueue("", { exclusive: true });

  // Bind the queue to the fanout exchange
  await channel.bindQueue(q.queue, "grades_sync_exchange", "");

  console.log("Waiting for grades events...");

  channel.consume(q.queue, async (msg) => {
    if (msg !== null) {
      const content = JSON.parse(msg.content.toString());
      console.log("Received", content.event);

      if (content.event === "grades_inserted") {
        const { grade } = content.payload;

        const {
          id: grade_id,
          user_id,
          class_id,
          class_institution_id,
          exam_period,
          grade: score,
          date_added,
          questions,
        } = grade["grade"];

        // INSERT into grades table
        await pool.query(
          `INSERT INTO grades (id, user_id, class_id, class_institution_id, exam_period, grade, date_added)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [
            grade_id,
            user_id,
            class_id,
            class_institution_id,
            exam_period,
            score,
            date_added,
          ]
        );

        for (const q of questions) {
          const { question_id, grade, weight } = q;

          await pool.query(
            `INSERT INTO questions (grade_id, question_id, grade, weight)
               VALUES (?, ?, ?, ?)`,
            [grade_id, question_id, grade, weight]
          );
        }

        channel.ack(msg);
      } else if (content.event === "grades_updated") {
        const { grade } = content.payload;

        const {
          id: grade_id,
          grade: score,
          date_added,
          questions,
        } = grade["grade"];

        // UPDATE grades table
        await pool.query(
          `UPDATE grades 
          SET status = true, grade = ?, date_finalized = ?
          WHERE id = ?`,
          [score, date_added, grade_id]
        );

        for (const q of questions) {
          const { question_id, grade, weight } = q;

          await pool.query(
            `UPDATE questions SET grade = ?, weight = ?
            WHERE grade_id = ? AND question_id = ?`,
            [grade, weight, grade_id, question_id]
          );
        }

        channel.ack(msg);
      } else {
        channel.nack(msg);
      }
    }
  });
};

module.exports = consumeGradesEvents;
