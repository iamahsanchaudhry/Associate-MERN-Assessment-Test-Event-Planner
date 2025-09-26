import Event from "../models/event.model.js";

// Create Event
export const createEvent = async (req, res) => {
  try {
    const { title, description, date, category } = req.body;

    const missingFields = [];
    if (!title) missingFields.push("Title");
    if (!date) missingFields.push("Date");
    if (!category) missingFields.push("Category");

    if (missingFields.length > 0) {
      const message = `${missingFields.join(", ")} ${missingFields.length === 1 ? 'is' : 'are'} required.`;
      return res.status(400).json({
        success: false,
        message,
      });
    }

    const event = await Event.create({
      title,
      description,
      date,
      category,
    });

    return res.status(201).json({
      success: true,
      message: "Event created successfully.",
      event,
    });
  } catch (error) {
    console.error("Create Event Error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Could not Create Event",
    });
  }
};

// Get All Events Or Get Filtered Events by Category
export const getEvents = async (req, res) => {
  try {
    const { category } = req.query;

    const filter = {};
    if (category) filter.category = category;

    const events = await Event.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: events.length,
      events,
    });
  } catch (error) {
    console.error("Get Events Error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Could not fetch events.",
    });
  }
};

// UpdateEvent
export const updateEvent = async (req, res) => {
  try {
    const { id } = req.params;

    const event = await Event.findOneAndUpdate(
      { _id: id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found or you are not authorized.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Event updated successfully.",
      event,
    });
  } catch (error) {
    console.error("Update Event Error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Could not update event.",
    });
  }
};

// DeleteEvent
export const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;

    const event = await Event.findOneAndDelete({
      _id: id,
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found or you are not authorized.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Event deleted successfully.",
    });
  } catch (error) {
    console.error("Delete Event Error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Could not delete event.",
    });
  }
};
