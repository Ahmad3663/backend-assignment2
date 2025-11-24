const Employee = require("../models/Employee");

// GET all employees
exports.getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.json(employees);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET one by id
exports.getEmployeeById = async (req, res) => {
  try {
    const emp = await Employee.findById(req.params.eid);
    if (!emp) return res.status(404).json({ message: "Employee not found" });
    res.json(emp);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE
exports.createEmployee = async (req, res) => {
  try {
    const { firstName, lastName, email, department, position, salary } = req.body || {};
    if (!firstName || !lastName || !email || !department || !position || salary === undefined) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const emp = await Employee.create({ firstName, lastName, email, department, position, salary });
    res.status(201).json(emp);
  } catch (err) {
    // duplicate email
    if (err.code === 11000) {
      return res.status(400).json({ message: "Employee email already exists" });
    }
    res.status(500).json({ message: err.message });
  }
};

// UPDATE
exports.updateEmployee = async (req, res) => {
  try {
    const updates = req.body || {};
    const emp = await Employee.findByIdAndUpdate(req.params.eid, updates, { new: true, runValidators: true });
    if (!emp) return res.status(404).json({ message: "Employee not found" });
    res.json(emp);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Employee email already exists" });
    }
    res.status(500).json({ message: err.message });
  }
};

// DELETE
exports.deleteEmployee = async (req, res) => {
  try {
    const emp = await Employee.findByIdAndDelete(req.params.eid);
    if (!emp) return res.status(404).json({ message: "Employee not found" });
    res.json({ message: "Employee deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// SEARCH by department/position
exports.searchEmployees = async (req, res) => {
  try {
    const { department, position } = req.query || {};
    const q = {};
    if (department) q.department = { $regex: department, $options: "i" };
    if (position) q.position = { $regex: position, $options: "i" };
    const employees = await Employee.find(q).sort({ createdAt: -1 });
    res.json(employees);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPLOAD profile picture + SAVE into employee doc
exports.uploadProfilePic = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const emp = await Employee.findById(req.params.eid);
    if (!emp) return res.status(404).json({ message: "Employee not found" });

    emp.profilePic = `/uploads/${req.file.filename}`;
    await emp.save();

    res.json({ message: "Profile picture uploaded", employee: emp });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
