import express from "express";
import "dotenv/config";
import { myQueue } from "./worker";

const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.post("/webhook", async (req, res) => {
  const { paymentId, status } = req.body as {
    paymentId: number;
    status: "paid";
  };
  myQueue.add("job", { paymentId, status });
  res.send("Webhook sent");
});

app.listen(port, () => {
  console.log(`app listening on port ${port}`);
});
