const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET ALL STUDENTS
router.get("/", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM tbl_student");
  res.json(rows);
});

// GET SINGLE STUDENT
router.get("/:id", async (req, res) => {
  const [rows] = await db.query(
    "SELECT * FROM tbl_student WHERE id = ?",
    [req.params.id]
  );
  res.json(rows[0]);
});

// ADD STUDENT
router.post("/", async (req, res) => {
  const { firstname, lastname, gender, age, course_id, department_id, status } = req.body;

  await db.query(
    "INSERT INTO tbl_student (firstname, lastname, gender, age, course_id, department_id, status) VALUES (?,?,?,?,?,?,?)",
    [firstname, lastname, gender, age, course_id, department_id, status]
  );

  res.json({ message: "Student added successfully" });
});

// UPDATE STUDENT INFO
router.put("/:id", async (req, res) => {
  const { firstname, lastname, gender, age, course_id, department_id } = req.body;

  await db.query(
    "UPDATE tbl_student SET firstname=?, lastname=?, gender=?, age=?, course_id=?, department_id=? WHERE id=?",
    [firstname, lastname, gender, age, course_id, department_id, req.params.id]
  );

  res.json({ message: "Student updated successfully" });
});

// UPDATE STATUS ONLY
router.patch("/:id/status", async (req, res) => {
  const { status } = req.body;

  await db.query(
    "UPDATE tbl_student SET status=? WHERE id=?",
    [status, req.params.id]
  );

  res.json({ message: "Status updated successfully" });
});

// DELETE STUDENT
router.delete("/:id", async (req, res) => {
  await db.query("DELETE FROM tbl_student WHERE id=?", [req.params.id]);
  res.json({ message: "Student deleted successfully" });
});

module.exports = router;
