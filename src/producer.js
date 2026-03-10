// producer.js
const { KAFKA_TOPIC_NAME } = require("./constant");
const kafka = require("./kafka");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const producer = kafka.producer();

async function sendMessage() {
  console.log("Connecting Producer");
  await producer.connect();
  console.log("Producer Connected Successfully");

  rl.setPrompt(">");
  rl.prompt();

  rl.on("line", async (line) => {
    const [riderName, location] = line.split(" ");

    await producer.send({
      topic: KAFKA_TOPIC_NAME,
      messages: [
        {
          partition: location.toLowerCase() === "north" ? 0 : 1, // Partition based on location
          key: "",
          value: JSON.stringify({ name: riderName, location }),
        },
      ],
    });
  }).on("close", async () => {
    console.log("Closing Producer");
    await producer.disconnect();
  });
}

sendMessage();
