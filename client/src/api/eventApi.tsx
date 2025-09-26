// src/api/eventsApi.ts
import axios from "axios";
import type {
  Event,
  EventPayload,
  EventResponse,
  EventsListResponse,
} from "@/types/EventType";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const getEvents = async (): Promise<Event[]> => {
  const response = await axios.get(`${API_BASE_URL}/event`);
  return response.data.events;
};

export const getEventById = async (id: string): Promise<EventsListResponse> => {
  const response = await axios.get(`${API_BASE_URL}/event/${id}`);
  return response.data.events;
};

export const createEvent = async (
  event: EventPayload
): Promise<EventResponse> => {
  const response = await axios.post(`${API_BASE_URL}/event`, event);
  return response.data;
};

export const updateEvent = async (
  id: string,
  event: EventPayload
): Promise<EventResponse> => {
  const response = await axios.put(`${API_BASE_URL}/event/${id}`, event);
  return response.data;
};


export const deleteEvent = async (id: string): Promise<{ success: boolean; message: string }> => {
  const response = await axios.delete(`${API_BASE_URL}/event/${id}`);
  return response.data;
};
