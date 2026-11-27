const jwt = require("jsonwebtoken");
const userModel = require("../model/user"); 

exports. authenticate = async (req, res, next) => {
  try {

    const auth = req.headers.authorization
    if (!auth)  {
      return res.status(401).json({
         message: "Access denied, No token provided" });
    }

    
    const token = auth.split(" ")[1];
    const decoded = await jwt.verify(token, process.env.JWT_SECRET);

    const user = await userModel.findById(decoded.id)
    if (!user) {
      return res.status(401).json({
         message: "User no longer exists" });
    }

    
    req.user = user
  next()
} catch (error) {
 return res.status(500).json({
  message: error.message
});
    
}
};
