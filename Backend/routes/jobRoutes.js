const express = require("express");

const {
  createJob,
  getAllJobs,
  getJobById,
  getMyJobs,
  updateJob,
  deleteJob,
} = require("../controllers/jobController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes
router.get("/", getAllJobs);
router.get("/:id", getJobById);

// Recruiter routes
router.post("/", protect, authorizeRoles("recruiter", "admin"), createJob);

router.get(
  "/recruiter/my-jobs",
  protect,
  authorizeRoles("recruiter", "admin"),
  getMyJobs,
);

router.put("/:id", protect, authorizeRoles("recruiter", "admin"), updateJob);

router.delete("/:id", protect, authorizeRoles("recruiter", "admin"), deleteJob);

module.exports = router;
