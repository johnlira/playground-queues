import axios from "axios";

for (let i = 0; i < 100; i++) {
  axios.post("http://localhost:3000/webhook", { paymentId: i, status: "paid" });
}
