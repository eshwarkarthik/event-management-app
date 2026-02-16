import express from "express";
import Registration from "../models/Registration.js";
import Event from "../models/Event.js";
import protect from "../middleware/protect.js";

const router = express.Router();

router.post("/:eventId", protect, async (req, res) => {
  const event = await Event.findById(req.params.eventId);

  const count = await Registration.countDocuments({
    event: req.params.eventId
  });

  if (count >= event.capacity) {
    return res.status(400).json({ message: "Event full" });
  }

  const exists = await Registration.findOne({
    user: req.user._id,
    event: req.params.eventId
  });

  if (exists) {
    return res.status(400).json({ message: "Already registered" });
  }

  await Registration.create({
    user: req.user._id,
    event: req.params.eventId
  });

  res.json({ message: "Registered successfully" });
});

router.delete("/:eventId", protect, async (req, res) => {
  await Registration.findOneAndDelete({
    user: req.user._id,
    event: req.params.eventId
  });

  res.json({ message: "Registration cancelled" });
});

export default router;