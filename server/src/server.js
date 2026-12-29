import express from "express";
import cors from "cors";
import { config } from "dotenv";
import path from "path";
import instrumentsRouter from "./routes/instruments.js";
import stateRouter from "./routes/state.js";
import { connectDB } from "./dbConnect.js";

config()

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(import.meta.dirname, "../public")));
app.use("/api/instruments", instrumentsRouter);
app.use("/api/state", stateRouter);

await connectDB();

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
