import mongoose from "mongoose";

const reportSchema = new mongoose.Schema({
    name: {type: String, required: true},
    description: {type: String, required: true},
    date: {type: Date, required: true},
    hours: {type: Number, required: true},
});

export const Report = mongoose.model("Report", reportSchema);