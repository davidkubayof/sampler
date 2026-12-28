import { Router } from "express";
import { instruments } from "../instruments.js";

const router = Router();

router.get("/", (req, res) => {
    res.json(instruments);
});

router.get("/:id", (req, res) => {
    const instrument = instruments.find((i) => i.id === req.params.id);
    if (!instrument) {
        return res.status(404).json({ error: "Instrument not found" });
    }
    res.json(instrument);
});

export default router;
