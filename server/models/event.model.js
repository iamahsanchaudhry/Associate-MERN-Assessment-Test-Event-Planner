import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  date: { type: Date, required: true },
  category: {
    type: String,
    enum: ["work", "personal", "sports"],
    required: true
  },
}, { timestamps: true });

const Event = mongoose.model("Event", eventSchema);
export default Event;