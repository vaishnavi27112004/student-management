
const express = require("express");
const app = express();

app.use(express.json());

let students = [];
let nextId = 1;

// Home route
app.get("/", (req, res) => {
    res.send("Student Management System API");
});

// Add student
app.post("/students", (req, res) => {
    const { name, age, course } = req.body;

    if (!name || !age || !course) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const student = {
        id: nextId++,
        name,
        age,
        course
    };

    students.push(student);

    res.status(201).json({
        message: "Student added successfully",
        student
    });
});

// View all students
app.get("/students", (req, res) => {
    res.json(students);
});

// Search student by ID
app.get("/students/:id", (req, res) => {
    const student = students.find(
        s => s.id === Number(req.params.id)
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
});

// Update student
app.put("/students/:id", (req, res) => {
    const student = students.find(
        s => s.id === Number(req.params.id)
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const { name, age, course } = req.body;

    if (!name || !age || !course) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    student.name = name;
    student.age = age;
    student.course = course;

    res.json({
        message: "Student updated successfully",
        student
    });
});

// Delete student
app.delete("/students/:id", (req, res) => {
    const index = students.findIndex(
        s => s.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students.splice(index, 1);

    res.json({
        message: "Student deleted successfully"
    });
});

// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
