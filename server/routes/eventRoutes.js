const express = require('express')
const router = express.Router()
const Event = require('../models/Event')

/*
  @route   POST /api/events
  @desc    Create new event
*/
router.post('/', async (req, res) => {
  try {
    const { title, description, date, location } = req.body

    const newEvent = new Event({
      title,
      description,
      date,
      location,
    })

    const savedEvent = await newEvent.save()

    res.status(201).json(savedEvent)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

/*
  @route   GET /api/events
  @desc    Get all events
*/
router.get('/', async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 })
    res.json(events)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router