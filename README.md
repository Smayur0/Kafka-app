# Kafka Rider Updates — Node.js Demo

A simple Node.js demo application using [KafkaJS](https://kafka.js.org/) to demonstrate Kafka **producers** and **consumers**. It simulates real-time rider location updates partitioned by region (North / South).

---

## Prerequisites

Make sure you have the following installed:

| Tool | Version | Purpose |
|------|---------|---------|
| [Node.js](https://nodejs.org/) | v14+ | Run the application |
| [Docker](https://www.docker.com/) | Latest | Run Kafka & Zookeeper |
| [Docker Compose](https://docs.docker.com/compose/) | Latest | Orchestrate containers |

---

## Project Structure

```
KAFKA/
├── docker-compose.yaml       # Spins up Zookeeper + Kafka broker
├── package.json              # Node.js dependencies
└── src/
    ├── constant.js           # Shared config (topic name, broker, group IDs, etc.)
    ├── kafka.js              # KafkaJS client instance
    ├── createTopic.js        # Admin script — creates the Kafka topic
    ├── producer.js           # Interactive CLI producer — sends rider location messages
    └── consumer.js           # Consumer — listens and prints messages from the topic
```

---

## Configuration

All Kafka settings live in `src/constant.js`:

| Constant | Default Value | Description |
|----------|--------------|-------------|
| `KAFKA_TOPIC_NAME` | `rider-updates` | Topic messages are published to |
| `KAFKA_BROKER` | `localhost:9092` | Kafka broker address |
| `KAFKA_CLIENT_ID` | `my-app` | KafkaJS client identifier |
| `KAFKA_GROUP_ID` | `rider-update-consumers` | Default consumer group ID |
| `KAFKA_NUM_PARTITIONS` | `2` | Number of topic partitions (0 = North, 1 = South) |
| `KAFKA_REPLICATION_FACTOR` | `1` | Replication factor for the topic |

---

## Steps to Run

### Step 1 — Install Dependencies

```bash
npm install
```

---

### Step 2 — Start Kafka & Zookeeper (Docker)

```bash
docker-compose up -d
```

This starts:
- **Zookeeper** on port `2181`
- **Kafka broker** on port `9092`

Verify both containers are running:

```bash
docker-compose ps
```

---

### Step 3 — Create the Kafka Topic

Run this **once** to create the `rider-updates` topic with 2 partitions:

```bash
node src/createTopic.js
```

Expected output:
```
Topic created
```

---

### Step 4 — Start Consumer(s)

Open one or more terminal windows and start consumers with different group IDs:

```bash
# Terminal 1
node src/consumer.js group-1

# Terminal 2 (optional — different consumer group)
node src/consumer.js group-2
```

Each consumer will subscribe to the `rider-updates` topic from the beginning and print incoming messages in the format:
```
[rider-updates | <partition> | <group-id>] {"name":"...","location":"..."}
```

---

### Step 5 — Start the Producer

Open a new terminal and run:

```bash
node src/producer.js
```

Once connected, type messages in the following format at the `>` prompt:

```
> <RiderName> <Location>
```

**Examples:**
```
> Tony north
> Bruce south
> Natasha north
```

- Location `north` → routed to **Partition 0**
- Any other location → routed to **Partition 1**

Press `Ctrl+C` to stop the producer.

---

## Stopping the Application

To stop and remove the Docker containers:

```bash
docker-compose down
```

---

## How It Works

```
Producer (CLI input)
       │
       ▼
  Kafka Broker (localhost:9092)
       │
       ├── Partition 0 (north riders)
       └── Partition 1 (south riders)
              │
              ▼
         Consumer(s)
     (grouped by group-id)
```

1. The **producer** reads `<name> <location>` from stdin and publishes a JSON message to the appropriate partition.
2. The **Kafka broker** (via Docker) stores and distributes messages.
3. Each **consumer** (identified by a group ID) reads from the topic and logs messages to the console.
