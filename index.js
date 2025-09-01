import express from "express";
import { config } from "dotenv";
config();
import restaurant from "./routes/restaurant.js";
import ConnectDB from "./connection/db.js";
const app = express();
app.use(express.json());

app.use("/restaurants", restaurant);

app.listen(5000, () => {
  ConnectDB();
  console.log("Server running on port http://localhost:5000");
});
("lSDjbNf4vGpRLBsb");
