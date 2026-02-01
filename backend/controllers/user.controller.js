import { connectToDB } from "../lib/db.js";

export const userProfile = async (req, res) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const db = await connectToDB();
    const [rows] = await db.query(
      "SELECT id, username, email FROM users WHERE id = ?",
      [req.userId],
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ user: rows[0] });
  } catch (err) {
    console.error("USER PROFILE ERROR 👉", err);
    return res.status(500).json({ message: "Server error" });
  }
};
