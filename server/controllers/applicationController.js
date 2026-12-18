import mongoose from "mongoose";
import Application from "../models/Application.js";
import Interview from "../models/Interview.js";

export async function getApplications(req, res, next) {
  try {
    const applications = await Application.find().sort({ applicationDate: -1, createdAt: -1 });
    res.json(applications);
  } catch (error) {
    next(error);
  }
}

export async function getApplicationById(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid application ID" });
    }

    const application = await Application.findById(req.params.id);
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.json(application);
  } catch (error) {
    next(error);
  }
}

export async function createApplication(req, res, next) {
  try {
    const application = await Application.create(req.body);
    res.status(201).json(application);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    next(error);
  }
}

export async function updateApplication(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid application ID" });
    }

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.json(application);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    next(error);
  }
}

export async function deleteApplication(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid application ID" });
    }

    const application = await Application.findByIdAndDelete(req.params.id);
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    await Interview.deleteMany({ applicationId: req.params.id });
    res.json({ message: "Application deleted", id: req.params.id });
  } catch (error) {
    next(error);
  }
}

export async function getDashboardStats(req, res, next) {
  try {
    const [total, interviews, offers, rejected] = await Promise.all([
      Application.countDocuments(),
      Application.countDocuments({ applicationStatus: "Interview" }),
      Application.countDocuments({ applicationStatus: "Offer" }),
      Application.countDocuments({ applicationStatus: "Rejected" }),
    ]);

    res.json({ total, interviews, offers, rejected });
  } catch (error) {
    next(error);
  }
}
