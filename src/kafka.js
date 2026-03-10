// kafka.js
const { Kafka } = require("kafkajs");
const { KAFKA_CLIENT_ID, KAFKA_BROKER } = require("./constant");

const kafka = new Kafka({
  clientId: KAFKA_CLIENT_ID,
  brokers: [KAFKA_BROKER],
});

module.exports = kafka;
