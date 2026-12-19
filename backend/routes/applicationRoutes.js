
const express = require("express");
const router = express.Router();

const applicationController = require("../controllers/applicationController");
const authMiddleware = require("../middleware/authMiddleware");
const uploadResume = require("../middleware/uploadMiddleware");

// Validate controller exports
const requiredControllers = [
    "applyForOpportunity",
    "getMyApplications",
    "getOpportunityApplications",
    "updateApplicationStatus"
];

requiredControllers.forEach((controller) => {
    if (typeof applicationController[controller] !== "function") {
        throw new Error(
            `Application controller function ${controller} is not exported`
        );
    }
});

// Validate authentication middleware
if (
    typeof authMiddleware.protect !== "function" ||
    typeof authMiddleware.authorize !== "function"
) {
    throw new Error("Authentication middleware exports are incorrect");
}

// Validate resume upload middleware
if (
    !uploadResume ||
    typeof uploadResume.single !== "function"
) {
    throw new Error(
        "Resume upload middleware is not configured correctly"
    );
}

// STUDENT: Apply for opportunity with resume upload debugging
router.post(
    "/apply",
    authMiddleware.protect,
    authMiddleware.authorize("student"),
    uploadResume.single("resume"),
    (req, res, next) => {
        console.log("========== RESUME UPLOAD DEBUG ==========");
        console.log("Request Body:", req.body);
        console.log("Uploaded File:", req.file);
        console.log("=========================================");

        next();
    },
    applicationController.applyForOpportunity
);

// STUDENT: View own applications
router.get(
    "/my-applications",
    authMiddleware.protect,
    authMiddleware.authorize("student"),
    applicationController.getMyApplications
);

// EDUCATOR: View applications for an opportunity
router.get(
    "/opportunity/:opportunityId",
    authMiddleware.protect,
    authMiddleware.authorize("educator"),
    applicationController.getOpportunityApplications
);

// EDUCATOR: Update application status
router.put(
    "/:applicationId/status",
    authMiddleware.protect,
    authMiddleware.authorize("educator"),
    applicationController.updateApplicationStatus
);

module.exports = router;




