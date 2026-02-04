import { Queue, Worker } from "bullmq";
import "dotenv/config";

const host = process.env.HOST;
const redisPort = Number(process.env.REDIS_PORT) || 6379;

export const myQueue = new Queue("myqueue", {
  connection: {
    host: host,
    port: redisPort,
  },
});

export const myWorker = new Worker(
  "myqueue",
  async (job) => {
    const data = job.data;
    console.log(`Webhook-${data.paymentId} done. Status: ${data.status}`);
  },
  {
    connection: {
      host: host,
      port: redisPort,
    },
  },
);

myWorker.on("ready", () => {
  console.log("Worker started...");
});

myWorker.on("error", (err) => {
  console.error("Worker error:", err);
});
