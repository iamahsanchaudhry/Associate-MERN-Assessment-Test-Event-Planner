// Your Event model (matches backend)
export interface Event {
  _id: string;
  title: string;
  description: string;
  date: string; // ISO string
  category: EventCategory;
  createdAt: string;
  updatedAt: string;
  __v?: number;
}

// Response when creating/updating/deleting a single event
export interface EventResponse {
  success: boolean;
  message: string;
  event: Event;
}

// Response when listing multiple events
export interface EventsListResponse {
  success: boolean;
  count: number;
  events: Event[];
}

// Payload for creating/updating an event
export const EventCategory = {
  Work: "work",
  Personal: "personal",
  Sports: "sports",
} as const;

export type EventCategory = (typeof EventCategory)[keyof typeof EventCategory];

export type EventPayload = {
  title: string;
  description: string;
  date: string;
  category: EventCategory;
};
