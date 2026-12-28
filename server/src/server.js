import express from "express";
import cors from "cors";
import { config } from "dotenv";
import path from "path";
import instrumentsRouter from "./routes/instruments.js";

config()

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(import.meta.dirname, "../public")));
app.use("/api/instruments", instrumentsRouter);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
