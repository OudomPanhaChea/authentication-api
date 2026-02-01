import { connectToDB } from "../lib/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
// import {cookie} from 'cookie-parser';

export const register = async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }
  if (!email.match(/^\S+@\S+\.\S+$/)) {
    return res.status(400).json({ message: "Invalid email format" });
  }
  if (password.length < 6) {
    return res.status(400).json({ message: "Password too short" });
  }

  try {
    const db = await connectToDB();
    const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [
      email,
    ]);

    if (rows.length > 0) {
      return res.status(409).json({ message: "user is already existed" });
    }

    const hashPassword = await bcrypt.hash(password, 10);
    await db.query(
      "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
      [username, email, hashPassword],
    );

    return res.status(201).json({ message: "user created successfully" });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const db = await connectToDB();
    const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [
      email,
    ]);

    if (
      rows.length === 0 ||
      !(await bcrypt.compare(password, rows[0].password))
    ) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    if (!process.env.JWT_KEY) {
      throw new Error("JWT_KEY is not defined");
    }

    const token = jwt.sign({ id: rows[0].id }, process.env.JWT_KEY, {
      expiresIn: "3h",
    });

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: process.env.NODE_ENV === "production" ? 'strict': 'lax',
      secure: process.env.NODE_ENV === "production",
      maxAge: 3 * 60 * 60 * 1000,
    })
    return res.status(200).json({ message: "Login successful" });
    // return res.status(200).json({
    //   message: "login successfully",
    //   token,
    // });
  } catch (err) {
    console.error("LOGIN ERROR 👉", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const logout = async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: process.env.NODE_ENV === "production" ? 'strict': 'lax',
    secure: process.env.NODE_ENV === "production" ,
  });

  res.status(200).json({ message: "Logged out" });bg 
}

export const verifyToken = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const decoded = jwt.verify(token, process.env.JWT_KEY);
    req.userId = decoded.id;

    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
