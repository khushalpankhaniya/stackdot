import express from "express";
import { Report } from "../schema/schema.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const reports = await Report.find();
        res.status(200).json(reports);
    } catch (error) {
        res.status(500).json({ message: error.message });
        console.log("error in get reports: ", error);
    }
});

router.post("/", async (req, res) => {
    const { name, description, date, hours } = req.body;
    try {
        const report = new Report({ name, description, date, hours });
        await report.save();
        res.status(201).json(report);
    } catch (error) {
        res.status(500).json({ message: error.message });
        console.log("error in post report: ", error);
    }
});

router.get("/:date", async (req, res) => {
    try {
        const { date } = req.params;

        const startDate = new Date(date);
        const endDate = new Date(date);
        endDate.setDate(endDate.getDate() + 1);
        const reports = await Report.find({ date: {$gte: startDate,$lt: endDate}});
        res.status(200).json(reports);
    } catch (error) {
        res.status(500).json({ message: error.message });
        console.log("error in filter by date: ", error);
    }
});

export default router;
