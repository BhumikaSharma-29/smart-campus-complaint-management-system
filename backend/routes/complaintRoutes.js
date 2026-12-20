const express = require('express')

const protect = require('../middleware/authMiddleware')

const {
  createComplaint,
  getStudentComplaints,
  getStaffComplaints,
  resolveComplaint,
  escalateComplaint,
} = require('../controllers/complaintController')

const router = express.Router()

router.post(
  '/',
  protect,
  createComplaint
)

router.get(
  '/student',
  protect,
  getStudentComplaints
)

router.get(
  '/staff',
  protect,
  getStaffComplaints
)

router.patch(
  '/:id/resolve',
  protect,
  resolveComplaint
)

router.patch(
  '/:id/escalate',
  protect,
  escalateComplaint
)

module.exports = router