import mongoose from "mongoose";
import Interview from "../models/Interview.js";
import Application from "../models/Application.js";

export async function getInterviews(req, res, next) {
  try {
    const filter = {};
    if (req.query.applicationId) {
      if (!mongoose.isValidObjectId(req.query.applicationId)) {
        return res.status(400).json({ message: "Invalid application ID" });
      }
      filter.applicationId = req.query.applicationId;
    }

    const interviews = await Interview.find(filter)
      .populate("applicationId", "companyName jobTitle")
      .sort({ interviewDate: 1, createdAt: -1 });

    res.json(interviews);
  } catch (error) {
    next(error);
  }
}

export async function getInterviewById(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid interview ID" });
    }

    const interview = await Interview.findById(req.params.id).populate(
      "applicationId",
      "companyName jobTitle"
    );

    if (!interview) {
      return res.status(404).json({ message: "Interview not found" });
    }

    res.json(interview);
  } catch (error) {
    next(error);
  }
}

export async function createInterview(req, res, next) {
  try {
    const { applicationId } = req.body;
    if (!applicationId || !mongoose.isValidObjectId(applicationId)) {
      return res.status(400).json({ message: "Valid applicationId is required" });
    }

    const applicationExists = await Application.exists({ _id: applicationId });
    if (!applicationExists) {
      return res.status(404).json({ message: "Referenced application not found" });
    }

    const interview = await Interview.create(req.body);
    const populated = await interview.populate(
      "applicationId",
      "companyName jobTitle"
    );

    res.status(201).json(populated);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    next(error);
  }
}

export async function updateInterview(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid interview ID" });
    }

    if (req.body.applicationId) {
      if (!mongoose.isValidObjectId(req.body.applicationId)) {
        return res.status(400).json({ message: "Invalid applicationId" });
      }
      const applicationExists = await Application.exists({
        _id: req.body.applicationId,
      });
      if (!applicationExists) {
        return res
          .status(404)
          .json({ message: "Referenced application not found" });
      }
    }

    const interview = await Interview.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate("applicationId", "companyName jobTitle");

    if (!interview) {
      return res.status(404).json({ message: "Interview not found" });
    }

    res.json(interview);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    next(error);
  }
}

export async function deleteInterview(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid interview ID" });
    }

    const interview = await Interview.findByIdAndDelete(req.params.id);
    if (!interview) {
      return res.status(404).json({ message: "Interview not found" });
    }

    res.json({ message: "Interview deleted", id: req.params.id });
  } catch (error) {
    next(error);
  }
}
