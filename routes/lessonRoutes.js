import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { Lesson } from "../models/lesson.model.js";

const router = Router();

router.get("/:level/:type", authMiddleware, async (req, res) => {
    try {
        const lessons = await Lesson.find({
            userId: req.user.id,
            level: req.params.level,
            type: req.params.type,
        });
        res.json(lessons);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");
    }
});

router.post("/update", authMiddleware, async (req, res) => {
    const {lessonId, level, type, status} = req.body;
    const userId = req.user.id;

    try {
        const filter = {userId, lessonId, level, type};
        const update = {status};

        const lesson = await Lesson.findOneAndUpdate(filter, update, {
            new: true,
            upsert: true,
        });
        res.json({
            message: "Progress saved",
            lesson
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");
    }
});

export default router;