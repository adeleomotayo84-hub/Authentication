const router = require("express").Router();

const {signUp,verifyEmail, login, forgotPassword, resetPassword, Onboarding,getProfile} = require("../controller/userController")
const { authenticate } = require("../middleware/authentication");
const uploads = require("../middleware/multer");

router.post("/signup",signUp)

router.post("/verifyEmail", verifyEmail);
router.post("/login", login)
router.post("/forgotpassword", forgotPassword);
router.post("/resetpassword", resetPassword);
router.patch("/onboarding", authenticate, uploads.single('profilePicture'), Onboarding)
router.get('/profilePicture', authenticate, getProfile)




module.exports = router

