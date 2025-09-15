import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    projectName: { type: String, required: true },
    projectType: { type: String, required: true },
    location: { type: String, required: true },
    description: { type: String, required: true },
    projectImages: [{ type: String }], // cloudinary URLs
    supportingDocs: [String], // e.g. PDF reports
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    ownerAddress:{ type: String }, // wallet address of owner

    // Verification
    verified: { type: Boolean, default: false },
    verificationBadge: { type: String },
    verificationDate: { type: Date },
    verifiedBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", // auditor
    },

    // Carbon credit data
    creditsAvailable: { type: Number, default: 0 },
    pricePerCredit: { type: Number, default: 0 },
    totalValue: { type: Number, default: 0 },
    co2Stored: { type: String },
    projectArea: { type: String },
    vintage: { type: String }, // year

    // Extra info
    developerName: { type: String },
    blockchain: { type: String , default: "Ethereum" }, // e.g. Ethereum, Polygon
    benefits: [String],
    sdgGoals: [String],
    priceHistory: [Number],
  },
  { timestamps: true }
);

projectSchema.pre("save", function (next) {
  this.totalValue = this.creditsAvailable * this.pricePerCredit;
  next();
});

export default mongoose.model("Project", projectSchema);
