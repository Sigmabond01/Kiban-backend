import { Router } from "express";
import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET

router.post("/register", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    try {
        let user = await User.findOne({ username });
        if(user) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        user = new User({
            username,
            password,
        });

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password,salt);

        await user.save();

        const payload = {
            user: {
                id: user.id,
            },
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            {expiresIn: "5h"},
            (err,token) => {
                if(err) throw err;
                res.status(201).json({
                    token
                });
            }
        );
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");
    }
});

router.post("/login", async(req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    if(!username || !password) {
        return res.status(400).json({
            message: "Please enter all the fields!"
        });
    }

    try {
        let user = await User.findOne({ username });
        if(!user) {
            return res.status(400).json({
                message: "Invalid credentials"
            });
        }

            const isMatch = await bcrypt.compare(password, user.password);
            if(!isMatch) {
                return res.status(400).json({
                    message: "Invalid credentials"
                });
            }

            const payload = { user: {id: user.id}};
            jwt.sign(
                payload,
                process.env.JWT_SECRET,
                {expiresIn: '5h'},
                (err, token) => {
                    if(err) throw err;
                    res.json({ token });
                }
            );
    } catch (err) {
        console.error(err.message);
        res.status(500).send("server error");
    }
})

export default router;