const express = require('express')
const router = express.Router()
const Project = require('../models/Project')
const { protect, adminOnly } = require('../middleware/authMiddleware')

// get all projects (member sees only theirs, admin sees all)
router.get('/', protect, async (req, res) => {
  try {
    let projects

    if (req.user.role === 'admin') {
      projects = await Project.find().populate('createdBy', 'name email').populate('members', 'name email')
    } else {
      projects = await Project.find({ members: req.user._id }).populate('createdBy', 'name email').populate('members', 'name email')
    }

    res.json(projects)
  } catch (err) {
    res.status(500).json({ message: 'something went wrong' })
  }
})

// create project - admin only
router.post('/', protect, adminOnly, async (req, res) => {
  const { name, description, members } = req.body

  if (!name) return res.status(400).json({ message: 'project name required' })

  try {
    const project = await Project.create({
      name,
      description,
      createdBy: req.user._id,
      members: members || []
    })
    res.status(201).json(project)
  } catch (err) {
    res.status(500).json({ message: 'server error' })
  }
})

// get single project
router.get('/:id', protect, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('createdBy', 'name email')
      .populate('members', 'name email')

    if (!project) return res.status(404).json({ message: 'project not found' })

    res.json(project)
  } catch (err) {
    res.status(500).json({ message: 'server error' })
  }
})

// update project - admin only
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const updated = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(updated)
  } catch (err) {
    res.status(500).json({ message: 'server error' })
  }
})

// delete project - admin only
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id)
    res.json({ message: 'project deleted' })
  } catch (err) {
    res.status(500).json({ message: 'server error' })
  }
})

module.exports = router
