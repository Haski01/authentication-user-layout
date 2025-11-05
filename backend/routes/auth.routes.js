import express from "express";
import { getMe, login, logout, signup } from "../controllers/authController.js";
import protectRoute from "../middleware/protectRoute.js";

const route = express.Router();

route.post("/signup", signup);
route.post("/login", login);
route.post("/logout", logout);
route.get("/me", protectRoute, getMe);

export default route;
