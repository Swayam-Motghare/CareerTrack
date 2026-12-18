import mongoose from "mongoose";

const interviewSchema = new mongoose.Schema(
  {
    applicationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Application",
      required: [true, "Application reference is required"],
    },
    interviewRound: {
      type: String,
      required: [true, "Interview round is required"],
      trim: true,
    },
    interviewDate: {
      type: Date,
      required: [true, "Interview date is required"],
    },
    // Stored as 24-hour local time string (e.g., "14:30")
    interviewTime: {
      type: String,
      required: [true, "Interview time is required"],
      trim: true,
    },
    interviewer: {
      type: String,
      trim: true,
      default: "",
    },
    meetingLink: {
      type: String,
      trim: true,
      default: "",
      validate: {
        validator: (value) => {
          if (!value) return true;
          try {
            const parsed = new URL(value);
            return parsed.protocol === "http:" || parsed.protocol === "https:";
          } catch {
            return false;
          }
        },
        message: "Meeting link must be a valid http or https URL",
      },
    },
    interviewType: {
      type: String,
      enum: ["Online", "Phone", "In-person"],
      default: "Online",
    },
    interviewStatus: {
      type: String,
      enum: ["Scheduled", "Completed", "Rescheduled", "Cancelled"],
      default: "Scheduled",
    },
    notes: {
      type: String,
      trim: true,
      default: "",
    },
    outcome: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const Interview = mongoose.model("Interview", interviewSchema);

export default Interview;
