import { Router } from "express";
import { instruments } from "../instruments.js";

const router = Router();

router.get("/", (req, res) => {
    if (instruments.length === 0) {
        return res.status(404).json({ error: "No instruments found" });
    }
    res.json(instruments.map(({ id, name, color }) => ({ id, name, color })));
});

router.get("/:id", (req, res) => {
    const instrument = instruments.find((i) => i.id === req.params.id);
    if (!instrument) {
        return res.status(404).json({ error: "Instrument not found" });
    }
    res.json({
        id: instrument.id,
        name: instrument.name,
        color: instrument.color,
        notes: instrument.notes.map(({ name, file }) => ({
            name,
            url: `/sounds/${instrument.id}/${file}`,
        })),
    });
});

export default router;
