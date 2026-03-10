// consumer.js
const { KAFKA_TOPIC_NAME, KAFKA_GROUP_ID } = require("./constant");
const kafka = require("./kafka");

const group = process.argv[2];
const consumer = kafka.consumer({ groupId: group });

async function startConsumer() {
  await consumer.connect();

  await consumer.subscribe({
    topic: KAFKA_TOPIC_NAME,
    fromBeginning: true,
  });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const data = message.value.toString();

      console.log(
        `[${topic} | ${partition} | ${group}] ${message.value.toString()}`,
      );
    },
  });
}

startConsumer();
