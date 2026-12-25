import User from "./auth.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

export const registerUser = async (data) => {
  const exists = await User.findOne({ email: data.email });

  if (exists) {
    throw Object.assign(new Error("Email already registered!"), {
      statusCode: 409,
    });
  }
  const hashed = await bcrypt.hash(data.password, 10);

  const user = await User.create({
    fullname: data.fullname,
    email: data.email,
    password: hashed,
    profession: data.profession,
    institutionOrCompany: data.institutionOrCompany,
    gender: data.gender,
    preferredArea: data.preferredArea,
    budgetMin: data.budgetMin,
    budgetMax: data.budgetMax,
  });
  return { user: user.toObject(), token: signToken(user._id) };
};

//Login user

export const loginUserService = async (email, password) => {
  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    throw Object.assign(new Error("Invalid email or password"), {
      statusCode: 401,
    });
  }

  const isPasswordMatch = await bcrypt.compare(password, user.password);

  if (!isPasswordMatch) {
    throw Object.assign(new Error("Invalid email or password"), {
      statusCode: 401,
    });
  }

  const userObject = user.toObject();
  delete userObject.password;

  return {
    user: userObject,
    token: signToken(user._id),
  };
};

const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRED || "7d",
  });
};
