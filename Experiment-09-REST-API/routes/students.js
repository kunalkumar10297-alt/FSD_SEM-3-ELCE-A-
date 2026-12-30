import express from "express";
import mongoose from "mongoose";
import Student from "../models/Student.js";

const router = express.Router();

// POST /students - Create a new student
router.post("/", async (req, res) => {
  try {
    const student = await Student.create(req.body);
    return res.status(201).json(student);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: "A student with this rollNo already exists" });
    }
    return res.status(400).json({ error: err.message });
  }
});

// GET /students - Retrieve all students
router.get("/", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    return res.status(200).json(students);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// PUT /students/:id - Update a student by ID
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: "Invalid student ID" });
    }
    const updated = await Student.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ error: "Student not found" });
    }
    return res.status(200).json(updated);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

// DELETE /students/:id - Delete a student by ID
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: "Invalid student ID" });
    }
    const deleted = await Student.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: "Student not found" });
    }
    return res.status(200).json({ message: "Student deleted" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;
