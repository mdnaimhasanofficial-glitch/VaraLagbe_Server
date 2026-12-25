
import { asyncHandler } from "../../utils/asyncHandler.js";
import { loginUserService, registerUser } from "./auth.service.js";

export const register = asyncHandler(async (req, res) => {
  const result = await registerUser(req.body);

  res.status(201).json({
    success: true,
    message: "Registration successful",
    data: result,
  });
});
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const result = await loginUserService(email, password);

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: result,
  });
});