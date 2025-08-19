// Employee routes: list all, create, delete, and update active status.

const express = require('express');
const router = express.Router();
const Employee = require('../models/Employee');

// GET /api/employees — list all employees
router.get('/', async (req, res) => {
  const employees = await Employee.find();
  res.json(employees);
});

// POST /api/employees — create a new employee (checks for existing by email)
router.post('/', async (req, res) => {
  const { fullName, email, password, phone } = req.body;

  // Prevent duplicate employee by email
  const existing = await Employee.findOne({ email });
  if (existing) return res.status(400).json({ message: 'עובד כבר קיים' });

  const employee = new Employee({
    fullName,
    email,
    password,   // NOTE: ensure hashing in the model/middleware
    phone,
    isActive: true
  });

  await employee.save();
  res.status(201).json(employee);
});

// DELETE /api/employees/:id — delete employee by id
router.delete('/:id', async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: 'נמחק בהצלחה' });
});

// PUT /api/employees/:id — update active status
router.put('/:id', async (req, res) => {
  const { isActive } = req.body;
  await Employee.findByIdAndUpdate(req.params.id, { isActive });
  res.json({ message: 'עודכן בהצלחה' });
});

module.exports = router;
