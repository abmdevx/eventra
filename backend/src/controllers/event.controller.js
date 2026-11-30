import Event from "../models/event.model.js";
import ApiError from "../utils/apiError.js"
import ApiResponse from "../utils/apiResponse.js"
import AsyncHandler from "../utils/asyncHandler.js";
import ai from "../utils/gemini.js";
import { recordAudit } from "../utils/audit.js";

// @desc  GET /api/events
export const getAllEvents = AsyncHandler(async (req, res) =>{
  // TODO: const events = await Event.find(); res.status(200).json(events);

  const events = await Event.find();

  return res
  .status(200)
  .json(new ApiResponse(
      200,
      events,
      "Events found successfully!"
  ))
})

// @desc  GET /api/events/:id
export const getEventById = AsyncHandler(async (req, res) => {
  // TODO: const event = await Event.findById(req.params.id);

  const { id } = req.params;

  if (!id) {
    throw new ApiError(400, "Event ID is required.");
  }

  const event = await Event.findById(id);

  if (!event) {
    throw new ApiError(404, "Event not found.");
  }

  return res
  .status(200)
  .json(new ApiResponse(
      200,
      event,
      "Event found successfully!"
  ))
})

// @desc  POST /api/events
export const createEvent = AsyncHandler(async (req, res) =>{
  // TODO: const event = await Event.create(req.body); res.status(201).json(event);

  const { title, description, date, location, capacity } = req.body;

  const event = await Event.create({
    title,
    description,
    date,
    location,
    capacity
  });
  
  if(!event) {
    throw new ApiError(500, "Event could not be created.");
  }

  await recordAudit(req, {
    action: "created",
    resource: "event",
    resourceId: event._id.toString(),
    details: `Created event "${event.title}".`,
  });

  return res
  .status(201)
  .json(new ApiResponse(
      201,
      event,
      "Event created successfully!"
  ))
})

// @desc  PUT /api/events/:id
export const updateEvent = AsyncHandler(async (req, res) =>{
  // TODO: const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });

  const { title, description, date, location, capacity } = req.body;

  const event = await Event.findByIdAndUpdate(req.params.id, {
    title,
    description,
    date,
    location,
    capacity
  }, { new: true });

  if(!event) {
    throw new ApiError(400, "Event could not be updated.");
  }

  await recordAudit(req, {
    action: "updated",
    resource: "event",
    resourceId: event._id.toString(),
    details: `Updated event "${event.title}".`,
  });

  return res
  .status(200)
  .json(new ApiResponse(
      200,
      event,
      "Event updated successfully!"
  ))
})

// @desc  DELETE /api/events/:id
export const deleteEvent = AsyncHandler(async (req, res) =>{
  // TODO: await Event.findByIdAndDelete(req.params.id);

  const event = await Event.findByIdAndDelete(req.params.id);

  if(!event) {
    throw new ApiError(400, "Event could not be deleted.");
  }

  await recordAudit(req, {
    action: "deleted",
    resource: "event",
    resourceId: event._id.toString(),
    details: `Deleted event "${event.title}".`,
  });

  return res
  .status(200)
  .json(new ApiResponse(
      200,
      event,
      "Event deleted successfully!"
  ))
})

// Generates a description from a title only. Nothing is saved here:
// the admin reviews the text and saves it with the normal create/update call.
export const generateDescriptionFromTitle = AsyncHandler(async (req, res) => {
  const { title } = req.body;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Write a professional and engaging event description for an event titled "${title}". The description must be between 20 and 30 words. Return only the description without quotation marks, headings, bullet points, or any extra text.`,
  });

  const description = response.text?.trim();
  if (!description) {
    throw new ApiError(502, "Could not generate a description. Please try again.");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, { description }, "Description generated successfully!"));
});
