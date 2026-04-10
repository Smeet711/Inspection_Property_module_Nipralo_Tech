import mongoose from "mongoose";

const inspectionSchema = new mongoose.Schema(
  {
    propertyId: { type: String, required: true },

    companyId: String,
    createdBy: String,

    assignedTo: String,

    assignedRole: {
      type: String,
      enum: ["investor", "property_manager", "team_member"],
    },

    status: {
      type: String,
      enum: [
        "scheduled",
        "assigned",
        "in_progress",
        "submitted",
        "report_generated",
      ],
      default: "scheduled",
    },

    overallScore: Number,

    startedAt: Date,
    submittedAt: Date,

    isOffline: Boolean,
    deviceId: String,

    deletedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export default mongoose.model("Inspection", inspectionSchema);