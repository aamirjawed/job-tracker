import mongoose from "mongoose";

export const JobSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    company: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        required: true,
    },
    resume: {
        type: String,
    },
    status: {
        type: String,
        enum: ["applied", "interview", "offer", "rejected"],
        default: "applied"
    },
    applyDate: {
        type: Date,
        default: Date.now,
    },

}, { timestamps: true })

export default mongoose.models.Job || mongoose.model("Job", JobSchema)