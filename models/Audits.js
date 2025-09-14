import mongoose from "mongoose";

const auditSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },
    auditor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Status
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    // AI assessment
    aiAssessment: {
      landArea: { type: Number, default: 0 }, // in hectares
      saplingCount: { type: Number, default: 0 },
      estimatedCO2: { type: Number, default: 0 }, // in tons
      recommendedCredits: { type: Number, default: 0 },
      notes: { type: String },
    },

    // Auditor verification
    auditorNotes: { type: String },
    finalCredits: { type: Number, default: 0 }, // credits approved by auditor
    verificationBadge: { type: String }, // e.g. "Gold Standard"
    verificationDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model("Audit", auditSchema);
