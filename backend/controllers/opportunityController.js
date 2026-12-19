
const Opportunity = require("../models/Opportunity");

// CREATE OPPORTUNITY
const createOpportunity = async (req, res) => {
    try {
        if (req.user.role !== "educator") {
            return res.status(403).json({
                success: false,
                message: "Only educators can create opportunities"
            });
        }

        const {
            title,
            company,
            description,
            type,
            location,
            skills,
            eligibility,
            stipend,
            deadline,
            applicationLink,
            applyLink
        } = req.body;

        if (!title || !company || !description || !type || !location || !deadline) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
        }

        const opportunity = await Opportunity.create({
            title,
            company,
            description,
            type,
            location,
            skills,
            eligibility,
            stipend,
            deadline,
            applicationLink: applicationLink || applyLink || "",
            postedBy: req.user.id
        });

        return res.status(201).json({
            success: true,
            message: "Opportunity created successfully",
            opportunity
        });

    } catch (error) {
        console.error("Create Opportunity Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Server error while creating opportunity"
        });
    }
};

// GET ALL OPPORTUNITIES
const getAllOpportunities = async (req, res) => {
    try {
        const opportunities = await Opportunity.find({
            status: "Active",
            deadline: { $gte: new Date() }
        }).populate("postedBy", "name email");

        return res.status(200).json({
            success: true,
            count: opportunities.length,
            opportunities
        });

    } catch (error) {
        console.error("Get Opportunities Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Server error while fetching opportunities"
        });
    }
};

// GET SINGLE OPPORTUNITY
const getOpportunityById = async (req, res) => {
    try {
        const opportunity = await Opportunity.findById(
            req.params.id
        ).populate("postedBy", "name email");

        if (!opportunity) {
            return res.status(404).json({
                success: false,
                message: "Opportunity not found"
            });
        }

        return res.status(200).json({
            success: true,
            opportunity
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Invalid opportunity ID"
        });
    }
};

// UPDATE OPPORTUNITY
const updateOpportunity = async (req, res) => {
    try {
        if (req.user.role !== "educator") {
            return res.status(403).json({
                success: false,
                message: "Only educators can update opportunities"
            });
        }

        const opportunity = await Opportunity.findById(req.params.id);

        if (!opportunity) {
            return res.status(404).json({
                success: false,
                message: "Opportunity not found"
            });
        }

        if (opportunity.postedBy.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "You can only update your own opportunities"
            });
        }

        const allowedFields = [
            "title",
            "company",
            "description",
            "type",
            "location",
            "skills",
            "eligibility",
            "stipend",
            "deadline",
            "applicationLink",
            "status"
        ];

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                opportunity[field] = req.body[field];
            }
        });

        await opportunity.save();

        return res.status(200).json({
            success: true,
            message: "Opportunity updated successfully",
            opportunity
        });

    } catch (error) {
        console.error("Update Opportunity Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Server error while updating opportunity"
        });
    }
};

// DELETE OPPORTUNITY
const deleteOpportunity = async (req, res) => {
    try {
        if (req.user.role !== "educator") {
            return res.status(403).json({
                success: false,
                message: "Only educators can delete opportunities"
            });
        }

        const opportunity = await Opportunity.findById(req.params.id);

        if (!opportunity) {
            return res.status(404).json({
                success: false,
                message: "Opportunity not found"
            });
        }

        if (opportunity.postedBy.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "You can only delete your own opportunities"
            });
        }

        await opportunity.deleteOne();

        return res.status(200).json({
            success: true,
            message: "Opportunity deleted successfully"
        });

    } catch (error) {
        console.error("Delete Opportunity Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Server error while deleting opportunity"
        });
    }
};

// EXPORT ALL CONTROLLER FUNCTIONS
module.exports = {
    createOpportunity,
    getAllOpportunities,
    getOpportunityById,
    updateOpportunity,
    deleteOpportunity
};




