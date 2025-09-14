import mongoose from "mongoose";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema(
  {
    organizationName: { type: String, required: true },
    organizationType: {
      type: String,
      required: true,
      enum: ["company", "ngo", "individual", "government", "community"],
    },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["user", "auditor", "admin"],
      default: "user",
    },
    walletAddress: { type: String },
    creditsOwned: [
      {
        projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project" },
        amount: Number,
      },
    ],
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

User.prototype.getJWTToken = function(secret , expiry){
    return jwt.sign(
        {id: this._id , role: this.role},
        secret,
        {expiresIn: expiry}
    );
}

export default User;
