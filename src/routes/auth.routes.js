import { Router } from "express";
import {
  registerUser,
  login,
  logoutUser,
  getcurrectUser,
  verifyEmail,
  resendEmailVerification,
  refreshAcessToken,
  forgotPasswordRequest,
  resetForgotPassword,
  changeCurrentPassword,
} from "../controllers/auth.controllers.js";
import {
  userRegistrationValidator,
  userLoginValidator,
  userChangeCurrentPasswordValidator,
  userForgotPasswordValidator,
  userResetforgotPasswordValidator,
} from "../validators/index.js";
import { validate } from "../middlewares/validator.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();
router.post(
  "/registration",
  userRegistrationValidator(),
  validate,
  registerUser,
);

//insecureUrl
router.post("/login", userLoginValidator(), validate, login);
router.route("/refresh-token").post(refreshAcessToken);
router.route("/verify-email/:verificationToken").get(verifyEmail);
router
  .route("/forgot-password")
  .post(userForgotPasswordValidator(), validate, forgotPasswordRequest);
router
  .route("/reset-password/:resetToken")
  .post(userResetforgotPasswordValidator(), validate, forgotPasswordRequest);
router
  .route("/reset-password/:resetToken")
  .post(userResetforgotPasswordValidator(), validate, resetForgotPassword);

//secureUrl
router.post("/logout", verifyJWT, logoutUser);
router.route("/current-user").get(verifyJWT, getcurrectUser);
router
  .route("/change-password")
  .post(
    verifyJWT,
    userChangeCurrentPasswordValidator(),
    validate,
    changeCurrentPassword,
  );
router
  .route("/resend-email-verification")
  .post(verifyJWT, resendEmailVerification);

export default router;
