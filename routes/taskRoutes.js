const express = require('express')
const router = express.Router()
const Task = require('../models/Task')
const { protect, adminOnly } = require('../middleware/authMiddleware')

// get tasks - filter by project if query param given
router.get('/', protect, async (req, res) => {
  try {
    const filter = {}
    if (req.query.project) filter.project = req.query.project
    if (req.query.status) filter.status = req.query.status

    // members only see tasks assigned to them
    if (req.user.role !== 'admin') {
      filter.assignedTo = req.user._id
    }

    const tasks = await Task.find(filter)
      .populate('assignedTo', 'name email')
      .populate('project', 'name')
      .populate('createdBy', 'name')

    res.json(tasks)
  } catch (err) {
    res.status(500).json({ message: 'server error' })
  }
})

// create task
router.post('/', protect, adminOnly, async (req, res) => {
  const { title, description, status, priority, dueDate, project, assignedTo } = req.body

  if (!title || !project) {
    return res.status(400).json({ message: 'title and project required' })
  }

  try {
    const task = await Task.create({
      title,
      description,
      status,
      priority,
      dueDate,
      project,
      assignedTo: assignedTo || null,
      createdBy: req.user._id
    })
    res.status(201).json(task)
  } catch (err) {
    res.status(500).json({ message: 'server error' })
  }
})

// update task status (members can update their own task status)
router.put('/:id', protect, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
    if (!task) return res.status(404).json({ message: 'task not found' })

    // member can only update status of their own tasks
    if (req.user.role !== 'admin') {
      if (String(task.assignedTo) !== String(req.user._id)) {
        return res.status(403).json({ message: 'not your task' })
      }
      // member can only change status
      task.status = req.body.status || task.status
    } else {
      // admin can change everything
      Object.assign(task, req.body)
    }

    const updated = await task.save()
    res.json(updated)
  } catch (err) {
    res.status(500).json({ message: 'server error' })
  }
})

// delete task - admin only
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id)
    res.json({ message: 'task deleted' })
  } catch (err) {
    res.status(500).json({ message: 'server error' })
  }
})

module.exports = router
