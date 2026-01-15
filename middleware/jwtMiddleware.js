const jwt = require("jsonwebtoken");

const jwtMiddleware = (req, res, next) => {
  console.log("Inside JWT Middleware");

  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json("No token provided");
  }


  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.jwtKey);
    console.log("Decoded Token:", decoded);

  
    req.payload = decoded.email;

    next();
  } catch (err) {
    return res.status(401).json("Authentication Error");
  }
};

module.exports = jwtMiddleware;
