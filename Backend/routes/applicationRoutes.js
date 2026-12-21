const express = require("express");

const {
  applyForJob,
  getMyApplications,
  getJobApplications,
  updateApplicationStatus,
  withdrawApplication,
} = require("../controllers/applicationController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

// Candidate routes
router.post("/:jobId/apply", protect, authorizeRoles("candidate"), applyForJob);

router.get(
  "/my-applications",
  protect,
  authorizeRoles("candidate"),
  getMyApplications,
);

router.delete(
  "/:id/withdraw",
  protect,
  authorizeRoles("candidate"),
  withdrawApplication,
);

// Recruiter routes
router.get(
  "/job/:jobId",
  protect,
  authorizeRoles("recruiter", "admin"),
  getJobApplications,
);

router.patch(
  "/:id/status",
  protect,
  authorizeRoles("recruiter", "admin"),
  updateApplicationStatus,
);

module.exports = router;
