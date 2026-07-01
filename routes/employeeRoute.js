import express from "express";
import {
  createEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  searchEmployees,
} from "../controllers/employeeController.js";

import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin Routes
router.post("/", protect, adminOnly, createEmployee);
router.put("/:id", protect, adminOnly, updateEmployee);
router.delete("/:id", protect, adminOnly, deleteEmployee);

// Authenticated User Routes
router.get("/", protect, getAllEmployees);
router.get("/search", protect, searchEmployees);
router.get("/:id", protect, getEmployeeById);

export default router;