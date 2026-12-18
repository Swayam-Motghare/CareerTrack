import express from "express";
import {
  getInterviews,
  getInterviewById,
  createInterview,
  updateInterview,
  deleteInterview,
} from "../controllers/interviewController.js";

const router = express.Router();

router.route("/").get(getInterviews).post(createInterview);
router
  .route("/:id")
  .get(getInterviewById)
  .put(updateInterview)
  .delete(deleteInterview);

export default router;
