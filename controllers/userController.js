import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import config from "../config/config.js";
import ms from "ms";

export const registerUser = async(req,res) =>{
    try {
        const { organizationName, organizationType, walletAddress, email, password, role } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already in use" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            organizationName,
            organizationType,
            walletAddress,
            email,
            password: hashedPassword,
            role
        });

        await newUser.save();

        const accessToken = newUser.getJWTToken(config.accessToken.secret, config.accessToken.expiry);
        const refreshToken = newUser.getJWTToken(config.refreshToken.secret, config.refreshToken.expiry);

        const options = {
          httpOnly: true,
          expires: new Date(Date.now() + ms(config.refreshToken.expiry)),
          secure: config.env === "production",
        };

        return res
          .status(201)
          .cookie("refreshToken", refreshToken, options)
          .json({ accessToken, user: newUser });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

export const loginUser = async(req,res) =>{
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const accessToken = user.getJWTToken(config.accessToken.secret, config.accessToken.expiry);
        const refreshToken = user.getJWTToken(config.refreshToken.secret, config.refreshToken.expiry);

        const options = {
            httpOnly: true,
            expires: new Date(Date.now() + ms(config.refreshToken.expiry)),
            secure: config.env === "production",
        };

        return res
            .status(200)
            .cookie("refreshToken", refreshToken, options)
            .json({ accessToken, user });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}