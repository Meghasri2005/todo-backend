const jwt = require("jsonwebtoken");

const Auth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  console.log("HEADERS:", req.headers);


  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Token missing" });
  }

  const token = authHeader.split(" ")[1].replace(/"/g, "");


  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ Attach user info
    req.userId = decoded.id;     // IMPORTANT
    

    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

module.exports={Auth} ;
