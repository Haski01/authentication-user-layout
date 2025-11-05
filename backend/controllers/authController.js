import User from "../models/User.js";
import bcrypt from "bcrypt";
import generateTokenAndSetCookie from "../utils/generateToken.js";

// signup
export const signup = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    // all field are required
    if (!fullName || !email || !password) {
      res.status(400).json({ error: "All fields are required" });
    }

    //  check password length
    if (password.length < 6) {
      res
        .status(400)
        .json({ error: "Password must be at least 6 characters long" });
    }

    // check user already existed in database
    const user = await User.findOne({ email });

    if (user) {
      return res.status(400).json({ error: "email already exists" });
    }

    // HASH PASSWORD HERE
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    //  create new user to db
    const newUser = new User({
      fullName,
      email,
      password: hashedPassword,
    });

    if (newUser) {
      generateTokenAndSetCookie(newUser._id, res); // GANERATE JWT TOKEN
      await newUser.save(); // save user to db

      res.status(201).json({
        message: "User registered",
        user: {
          id: newUser._id,
          fullName: newUser.fullName,
          email: newUser.email,
        },
      });
    }
  } catch (error) {
    console.log("Error in signup controller", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ error: "All fields are required!" });
    }

    // check user exist or not
    const user = await User.findOne({ email });
    const isPasswordCorrect = await bcrypt.compare(
      password,
      user?.password || ""
    );

    if (!user || !isPasswordCorrect) {
      res.status(400).json({ error: "Invalid email or password" });
    }

    // generate and set jwt token
    generateTokenAndSetCookie(user._id, res);

    // send response to frontend
    res.json({
      message: "Logged in",
      user: { id: user._id, fullName: user.fullName, email: user.email },
    });
  } catch (error) {
    console.log("Error in login controller", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// logout
export const logout = (req, res) => {
  try {
    // res.cookie("jwt", "", { maxAge: 0 });
    res.clearCookie("jwt");
    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    console.log("Error in logout controller", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// getMe route
export const getMe = async (req, res) => {
  const user = await User.findById(req.user).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json({ user });
};
