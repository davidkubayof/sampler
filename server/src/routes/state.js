import { Router } from 'express';
import State from '../models/State.js';

const router = Router();

router.get("/", async (req, res) => {
    const state = await State.findOne();
    res.json(state);
});

router.put("/", async (req, res) => {
    const { columns, speed, volume, isLooping, instrumentIds, activeCells } = req.body ?? {};
    try {
        await State.updateOne({}, { columns, speed, volume, isLooping, instrumentIds, activeCells }, { upsert: true });
        res.json({ message: "saved" });
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
});

export default router;

