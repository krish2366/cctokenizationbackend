import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },
    buyer: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, 
    seller: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, 
    type: {
      type: String,
      enum: ["buy", "transfer", "retire"],
      required: true,
    },
    amount: { type: Number, required: true }, // credits count
    pricePerCredit: { type: Number },
    totalValue: { type: Number },
    status: {
      type: String,
      enum: ["pending", "completed", "failed"],
      default: "pending",
    },
    transactionHash: { type: String }, 
  },
  { timestamps: true }
);

transactionSchema.pre("save", function (next) {
  if (this.pricePerCredit && this.amount) {
    this.totalValue = this.pricePerCredit * this.amount;
  }
  next();
});

export default mongoose.model("Transaction", transactionSchema);
