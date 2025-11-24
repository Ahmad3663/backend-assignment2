const express = require("express");
const {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  searchEmployees,
  uploadProfilePic
} = require("../controllers/employeeController");

const auth = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

// protect all routes below
router.use(auth);

router.get("/employees/search", searchEmployees);
router.get("/employees", getEmployees);
router.post("/employees", createEmployee);
router.get("/employees/:eid", getEmployeeById);
router.put("/employees/:eid", updateEmployee);
router.delete("/employees/:eid", deleteEmployee);

// file upload must be field name "photo"
router.post("/employees/:eid/upload", upload.single("photo"), uploadProfilePic);

module.exports = router;
