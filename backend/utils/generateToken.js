import jwt from "jsonwebtoken";

const generateTokenAndSetCookie = (userId, res) => {
  // create token
  const token = jwt.sign(
    { userId: userId },
    process.env.JWT_SECRET || "changeme",
    {
      expiresIn: "7d",
    }
  );

  // set secure cookie (in production set secure:true and sameSite appropriately)
  res.cookie("jwt", token, {
    maxAge: 7 * 24 * 60 * 60 * 1000, // MS
    httpOnly: true, // prevent XSS attacks cross-site scripting attacks
    sameSite: "strict", // CSRF attacks cross-site request forgery attacks
    secure: process.env.NODE_ENV !== "development",
  });
};

export default generateTokenAndSetCookie;
