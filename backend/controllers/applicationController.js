
const Application = require("../models/Application");
const Opportunity = require("../models/Opportunity");
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");

// DELETE UPLOADED RESUME
const deleteResume = (filePath) => {
    if (filePath && fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
    }
};

// APPLY FOR OPPORTUNITY
const applyForOpportunity = async (req, res) => {
    let resumePath = null;

    try {
        const { opportunityId, coverLetter } = req.body;

        if (!req.user || !req.user.id) {
            return res.status(401).json({
                success: false,
                message: "Authentication required"
            });
        }

        if (!opportunityId || !mongoose.Types.ObjectId.isValid(opportunityId)) {
            return res.status(400).json({
                success: false,
                message: "Valid opportunity ID is required"
            });
        }

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload your resume"
            });
        }

        resumePath = path.join(
            __dirname,
            "../uploads/resumes",
            req.file.filename
        );

        const opportunity = await Opportunity.findById(opportunityId);

        if (!opportunity) {
            deleteResume(resumePath);
            return res.status(404).json({
                success: false,
                message: "Opportunity not found"
            });
        }

        if (opportunity.status !== "Active") {
            deleteResume(resumePath);
            return res.status(400).json({
                success: false,
                message: "This opportunity is closed"
            });
        }

        if (
            opportunity.deadline &&
            new Date(opportunity.deadline).getTime() < Date.now()
        ) {
            deleteResume(resumePath);
            return res.status(400).json({
                success: false,
                message: "Application deadline has passed"
            });
        }

        const existingApplication = await Application.findOne({
            opportunity: opportunityId,
            student: req.user.id
        });

        if (existingApplication) {
            deleteResume(resumePath);
            return res.status(400).json({
                success: false,
                message: "You have already applied for this opportunity"
            });
        }

        const application = await Application.create({
            opportunity: opportunityId,
            student: req.user.id,
            resume: `/uploads/resumes/${req.file.filename}`,
            coverLetter: coverLetter || ""
        });

        return res.status(201).json({
            success: true,
            message: "Application submitted successfully",
            application
        });

    } catch (error) {
        try {
            deleteResume(resumePath);
        } catch (fileError) {
            console.error("Resume cleanup error:", fileError.message);
        }

        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: "You have already applied for this opportunity"
            });
        }

        console.error("Application Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to submit application"
        });
    }
};

// STUDENT: GET MY APPLICATIONS
const getMyApplications = async (req, res) => {
    try {
        const applications = await Application.find({
            student: req.user.id
        })
            .populate(
                "opportunity",
                "title company type location stipend deadline status"
            )
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: applications.length,
            applications
        });

    } catch (error) {
        console.error("Get My Applications Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve applications"
        });
    }
};

// EDUCATOR: GET APPLICATIONS FOR AN OPPORTUNITY
const getOpportunityApplications = async (req, res) => {
    try {
        const { opportunityId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(opportunityId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid opportunity ID"
            });
        }

        const opportunity = await Opportunity.findById(opportunityId);

        if (!opportunity) {
            return res.status(404).json({
                success: false,
                message: "Opportunity not found"
            });
        }

        if (
            !opportunity.postedBy ||
            opportunity.postedBy.toString() !== req.user.id
        ) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to view these applications"
            });
        }

        const applications = await Application.find({
            opportunity: opportunityId
        })
            .populate("student", "name email")
            .populate("opportunity", "title company")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: applications.length,
            applications
        });

    } catch (error) {
        console.error("Get Opportunity Applications Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve opportunity applications"
        });
    }
};

// EDUCATOR: UPDATE APPLICATION STATUS
const updateApplicationStatus = async (req, res) => {
    try {
        const { applicationId } = req.params;
        const { status } = req.body;

        const allowedStatuses = [
            "Pending",
            "Under Review",
            "Shortlisted",
            "Rejected",
            "Selected"
        ];

        if (!mongoose.Types.ObjectId.isValid(applicationId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid application ID"
            });
        }

        if (!status || !allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid application status",
                allowedStatuses
            });
        }

        const application = await Application.findById(applicationId)
            .populate("opportunity");

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        if (
            !application.opportunity ||
            !application.opportunity.postedBy ||
            application.opportunity.postedBy.toString() !== req.user.id
        ) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to update this application"
            });
        }

        application.status = status;

        await application.save();

        return res.status(200).json({
            success: true,
            message: "Application status updated successfully",
            application
        });

    } catch (error) {
        console.error("Update Application Status Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update application status"
        });
    }
};

// EXPORT ALL CONTROLLERS
module.exports = {
    applyForOpportunity,
    getMyApplications,
    getOpportunityApplications,
    updateApplicationStatus
};



