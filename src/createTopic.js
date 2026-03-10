// createTopic.js
const {
  KAFKA_TOPIC_NAME,
  KAFKA_NUM_PARTITIONS,
  KAFKA_REPLICATION_FACTOR,
} = require("./constant");
const kafka = require("./kafka");


async function createTopic() {

  const admin = kafka.admin();
  
  await admin.connect();

  await admin.createTopics({
    topics: [
      {
        topic: KAFKA_TOPIC_NAME,
        numPartitions: KAFKA_NUM_PARTITIONS,
        replicationFactor: KAFKA_REPLICATION_FACTOR,
      },
    ],
  });

  console.log("Topic created");

  await admin.disconnect();
}

createTopic();
