
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullname: {
      type: String,
      required: true,
      trim: true,
      minLength: 3,
      maxLength: 50,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxLength: 100,
    },

    password: {
      type: String,
      required: true,
      minLength: 8,
      select: false,
    },

    profession: {
      type: String,
      required: true,
      enum: ["Student", "Job-Holder", "Business-Man", "Other"],
      default: "Other",
    },

    institutionOrCompany: {
      type: String,
      trim: true,
      default: "",
    },

    gender: {
      type: String,
      enum: ["male", "female", "other", "prefer-not-to-say"],
      default: "prefer-not-to-say",
    },

    preferredArea: {
      type: String,
      trim: true,
      default: "",
    },

    budgetMin: {
      type: Number,
      min: 0,
      default: 0,
    },

    budgetMax: {
      type: Number,
      min: 0,
      default: 0,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    verified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;
