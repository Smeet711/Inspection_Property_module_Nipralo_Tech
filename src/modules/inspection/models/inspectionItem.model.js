import mongoose from "mongoose";

const issueSchema = new mongoose.Schema({
  type: { type: String, enum: ["minor", "major", "critical"] },
  description: String,
});

const inspectionItemSchema = new mongoose.Schema(
  {
    inspectionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Inspection",
    },

    roomName: String,
    score: Number,
    notes: String,

    issues: [issueSchema],
    photos: [String],
  },
  { timestamps: true }
);

export default mongoose.model("InspectionItem", inspectionItemSchema);