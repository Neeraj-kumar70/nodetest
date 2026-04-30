const express = require('express');
const student = require('../model/Student');

const router = express.Router();

// GET all students
router.get("/", async(req, res)=>{
    try {
        const students = await student.find({});
        res.json(students);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
})


router.post("/", async(req, res)=>{
    try{
        const newStudent = await student.create(req.body);
        res.status(201).json(newStudent);
    } catch(err){
        console.log(err);
        res.status(500).json({ error: err.message });
    }
})


router.get("/:id", async(req, res)=>{
    try {
        const studentData = await student.findById(req.params.id);
        res.json(studentData);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
})


router.patch("/:id", async(req, res)=>{
    try {
        const studentid = req.params.id;
        const updatedata = req.body;
        const updated = await student.findByIdAndUpdate(studentid, updatedata, { new: true });
        res.json(updated);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
})


router.delete("/:id", async(req, res)=>{
    try {
        const studentid = req.params.id;
        await student.findByIdAndDelete(studentid);
        res.json({ message: 'Student deleted' });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
})

module.exports = router;