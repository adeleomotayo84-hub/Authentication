const router = require("express").Router();

const {signUp,verifyEmail, login} = require("../controller/userController")

router.post("/signup",signUp)

router.post("/verifyEmail", verifyEmail);
router.post("/login", login)

module.exports = router

