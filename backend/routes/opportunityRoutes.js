
const express = require("express");
const router = express.Router();

const opportunityController = require("../controllers/opportunityController");
const { protect } = require("../middleware/authMiddleware");

const {
    createOpportunity,
    getAllOpportunities,
    getOpportunityById,
    updateOpportunity,
    deleteOpportunity
} = opportunityController;

// VERIFY CONTROLLER FUNCTIONS
if (
    typeof createOpportunity !== "function" ||
    typeof getAllOpportunities !== "function" ||
    typeof getOpportunityById !== "function" ||
    typeof updateOpportunity !== "function" ||
    typeof deleteOpportunity !== "function"
) {
    throw new Error("Opportunity controller functions are not exported correctly");
}

if (typeof protect !== "function") {
    throw new Error("Protect middleware is not exported correctly");
}

// GET ALL OPPORTUNITIES
router.get("/", getAllOpportunities);

// GET SINGLE OPPORTUNITY
router.get("/:id", getOpportunityById);

// CREATE OPPORTUNITY
router.post("/", protect, createOpportunity);

// UPDATE OPPORTUNITY
router.put("/:id", protect, updateOpportunity);

// DELETE OPPORTUNITY
router.delete("/:id", protect, deleteOpportunity);

module.exports = router;

