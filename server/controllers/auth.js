import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"

import student from '../models/student.js'
import warden from "../models/warden.js"

// Student signup without OTP
export const studentSignup = async (req, res) => {
    const { name, enrollment, email, password, hostel } = req.body;
    try {
        // Simple email and password validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(email)) {
            return res.status(400).json({ message: "Invalid email address" });
        }
        if(!password || password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters" });
        }
        // Check if user already exists
        const existingUser = await student.findOne({ enrollment });
        if(existingUser){
            return res.status(409).json({ message: "User already exists with this enrollment number" });
        }
        const hashedPassword = await bcrypt.hash(password, 12);
        const newUser = await student.create({ name, enrollment, email, password: hashedPassword, hostel });
        const token = jwt.sign({ enrollment: newUser.enrollment, id: newUser._id }, "test", { expiresIn: '1h' });
        res.status(200).json({ result: newUser, token });
    } catch (error) {
        res.status(500).json({ message: "Something went wrong..." });
    }
}

// Student login remains unchanged
export const studentLogin = async (req, res) => {
    const { enrollment, password } = req.body;
    try {
        console.log("Login student with data:", { enrollment, password });
        const existingUser = await student.findOne({ enrollment });
        if(!existingUser){
            return res.status(404).json({ message: "User doesn't exist" });
        }
        const isPasswordCrt = await bcrypt.compare(password, existingUser.password);
        if(!isPasswordCrt){
            return res.status(400).json({ message: "Invalid credentials" });
        }
        const token = jwt.sign({ enrollment: existingUser.enrollment, id: existingUser._id }, "test", { expiresIn: '1h' });
        console.log("Student login:", existingUser);
        res.status(200).json({ result: existingUser, token });
    } catch (error) {
        res.status(500).json({ message: "Something went wrong..." });
    }
}

// Warden signup without OTP
export const wardenSignup = async (req, res) => {
    const { name, employee, email, password, hostel } = req.body;
    try {
        // Simple email and password validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(email)) {
            return res.status(400).json({ message: "Invalid email address" });
        }
        if(!password || password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters" });
        }
        // Check if warden already exists
        const existingUser = await warden.findOne({ employee });
        if(existingUser){
            return res.status(409).json({ message: "User already exists with this employee number" });
        }
        const hashedPassword = await bcrypt.hash(password, 12);
        const newUser = await warden.create({ name, employee, email, password: hashedPassword, hostel });
        const token = jwt.sign({ employee: newUser.employee, id: newUser._id }, "test", { expiresIn: '1h' });
        res.status(200).json({ result: newUser, token });
    } catch (error) {
        res.status(500).json({ message: "Something went wrong..." });
    }
}

// Warden login remains unchanged
export const wardenLogin = async (req, res) => {
    const { employee, password } = req.body;
    try {
        const existingUser = await warden.findOne({ employee });
        if(!existingUser){
            return res.status(404).json({ message: "User doesn't exist" });
        }
        const isPasswordCrt = await bcrypt.compare(password, existingUser.password);
        if(!isPasswordCrt){
            return res.status(400).json({ message: "Invalid credentials" });
        }
        const token = jwt.sign({ employee: existingUser.employee, id: existingUser._id }, "test", { expiresIn: '1h' });
        console.log("Warden login:", existingUser);
        res.status(200).json({ result: existingUser, token });
    } catch (error) {
        res.status(500).json({ message: "Something went wrong..." });
    }
}