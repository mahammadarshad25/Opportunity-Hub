

const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
    {
        opportunity: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Opportunity",
            required: true
        },

        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        resume: {
            type: String,
            required: [true, "Resume is required"]
        },

        coverLetter: {
            type: String,
            trim: true,
            maxlength: [2000, "Cover letter cannot exceed 2000 characters"],
            default: ""
        },

        status: {
            type: String,
            enum: [
                "Pending",
                "Under Review",
                "Shortlisted",
                "Rejected",
                "Selected"
            ],
            default: "Pending"
        }
    },
    {
        timestamps: true
    }
);

// Prevent duplicate applications
applicationSchema.index(
    { opportunity: 1, student: 1 },
    { unique: true }
);

module.exports = mongoose.model(
    "Application",
    applicationSchema
);
