const router = require('express').Router();
const Employee = require('../models/Employee');
const verify = require('../middleware/verifyToken'); // Use the fixed middleware path

// 1. CREATE: Add a new employee
router.post('/add', verify, async (req, res) => {
    const employee = new Employee({
        name: req.body.name,
        email: req.body.email,
        position: req.body.position,
        department: req.body.department,
        salary: req.body.salary
    });
    try {
        const savedEmployee = await employee.save();
        res.send(savedEmployee);
    } catch (err) {
        res.status(400).send(err);
    }
});

// 2. READ: Get all employees
router.get('/', verify, async (req, res) => {
    try {
        const employees = await Employee.find();
        res.json(employees);
    } catch (err) {
        res.status(500).send(err);
    }
});

// 3. UPDATE: Update employee by ID
router.put('/:id', verify, async (req, res) => {
    try {
        const updatedEmployee = await Employee.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true }
        );
        res.send(updatedEmployee);
    } catch (err) {
        res.status(400).send(err);
    }
});

// 4. DELETE: Remove an employee record
router.delete('/:id', verify, async (req, res) => {
    try {
        await Employee.findByIdAndDelete(req.params.id);
        res.send({ message: "Employee successfully deleted" });
    } catch (err) {
        res.status(400).send(err);
    }
});

module.exports = router;