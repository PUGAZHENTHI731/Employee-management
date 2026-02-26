import express from 'express';
import { create_data, All_employee,get_single_employee,update_employee,delete_employee } from '../controller/employee_controller.js';

const router = express.Router();

// Create Employee
router.post("/employee", create_data);

// Get Single Employee
router.get("/employee/:id", get_single_employee);

// Update Employee
router.put("/employee/:id", update_employee);

// Delete Employee
router.delete("/employee/:id", delete_employee);

// Get All Employees
router.get("/employee", All_employee);

export default router;