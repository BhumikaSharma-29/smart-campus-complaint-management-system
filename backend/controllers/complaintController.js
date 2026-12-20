const Complaint = require('../models/complaint')

const createComplaint = async (req, res) => {
  try {
    const {
      title,
      category,
      description,
    } = req.body

    if (!title || !category || !description) {
      return res.status(400).json({
        message: 'All fields are required',
      })
    }

    const complaint = await Complaint.create({
      student: req.user.id,

      studentName: req.user.name,

      title,

      category,

      description,

      status: 'Complaint Submitted',

      currentLevel: 'Mentor',

      resolvedBy: null,

      timeline: [
        {
          title: 'Complaint Submitted',
          detail: 'Complaint submitted by student',
        },
      ],
    })

    res.status(201).json({
      message: 'Complaint submitted successfully',
      complaint,
    })
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}

const getStudentComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({
      student: req.user.id,
    }).sort({
      createdAt: -1,
    })

    res.json(complaints)
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}

const getStaffComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({
      currentLevel: req.user.role,
    }).sort({
      createdAt: -1,
    })

    res.json(complaints)
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}

const resolveComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(
      req.params.id
    )

    if (!complaint) {
      return res.status(404).json({
        message: 'Complaint not found',
      })
    }

    const role = req.user.role

    if (complaint.currentLevel !== role) {
      return res.status(403).json({
        message: 'You cannot resolve this complaint',
      })
    }

    let reviewTitle = ''
    let reviewDetail = ''

    if (role === 'Mentor') {
      reviewTitle = 'Mentor Review'
      reviewDetail = 'Complaint reviewed by Mentor'
    }

    if (role === 'HOD') {
      reviewTitle = 'HOD Review'
      reviewDetail = 'Complaint reviewed by HOD'
    }

    if (role === 'Higher Management') {
      reviewTitle = 'Higher Management Review'
      reviewDetail =
        'Complaint reviewed by Higher Management'
    }

    complaint.timeline.push({
      title: reviewTitle,
      detail: reviewDetail,
    })

    complaint.timeline.push({
      title: 'Complaint Closed',
      detail: `Resolved by ${role}`,
    })

    complaint.status = `Resolved by ${role}`

    complaint.currentLevel = 'Closed'

    complaint.resolvedBy = role

    await complaint.save()

    res.json({
      message: 'Complaint resolved successfully',
      complaint,
    })
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}

const escalateComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(
      req.params.id
    )

    if (!complaint) {
      return res.status(404).json({
        message: 'Complaint not found',
      })
    }

    const role = req.user.role

    if (complaint.currentLevel !== role) {
      return res.status(403).json({
        message: 'You cannot escalate this complaint',
      })
    }

    if (role === 'Mentor') {
      complaint.timeline.push({
        title: 'Mentor Review',
        detail: 'Complaint reviewed by Mentor',
      })

      complaint.timeline.push({
        title: 'Mentor Escalated to HOD',
        detail:
          'Mentor could not resolve the complaint',
      })

      complaint.status = 'Mentor Escalated to HOD'

      complaint.currentLevel = 'HOD'
    }

    else if (role === 'HOD') {
      complaint.timeline.push({
        title: 'HOD Review',
        detail: 'Complaint reviewed by HOD',
      })

      complaint.timeline.push({
        title: 'HOD Escalated to Higher Management',
        detail:
          'HOD could not resolve the complaint',
      })

      complaint.status =
        'HOD Escalated to Higher Management'

      complaint.currentLevel =
        'Higher Management'
    }

    else {
      return res.status(400).json({
        message:
          'Higher Management cannot escalate further',
      })
    }

    await complaint.save()

    res.json({
      message: 'Complaint escalated successfully',
      complaint,
    })
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}

module.exports = {
  createComplaint,
  getStudentComplaints,
  getStaffComplaints,
  resolveComplaint,
  escalateComplaint,
}