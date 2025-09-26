// src/pages/LandingPage.tsx
import React, { useEffect, useState } from "react";
import { Filter, Loader2 } from "lucide-react";
import Header from "@/components/Header";
import EventList from "@/components/Event/EventList";
import type { Event, EventPayload } from "@/types/EventType";
import {
  createEvent,
  deleteEvent,
  getEvents,
  updateEvent,
} from "@/api/eventApi";
import { AddEventDialog } from "@/components/Event/AddEvent";
import { UpdateEvent } from "@/components/Event/UpdateEvent";
import { DeleteEvent } from "@/components/Event/DeleteEvent";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";

function LandingPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const [addEventOpen, setAddEventOpen] = useState<boolean>(false);
  const [createEventLoading, setCreateEventLoading] = useState<boolean>(false);

  const [editEventOpen, setEditEventOpen] = useState<boolean>(false);
  const [eventBeingUpdated, setEventBeingUpdated] = useState<Event | null>(
    null
  );

  const [deleteEventOpen, setDeleteEventOpen] = useState<boolean>(false);
  const [eventBeingDeleted, setEventBeingDeleted] = useState<Event | null>(
    null
  );

  const [selectedCategory, setSelectedCategory] = useState<
    "all" | "work" | "personal" | "sports"
  >("all");

  // Add Event
  const handleAddEvent = async (eventData: EventPayload) => {
    setCreateEventLoading(true);
    try {
      const response = await createEvent(eventData);
      if (response.success) {
        setAddEventOpen(false);
        toast.success("Event created!", {
          description: "Your event has been created successfully!",
          duration: 3000,
        });
        fetchEventList();
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      console.error("Add event failed:", error);
      toast.error("Add failed", {
        description: "Could not Add Event. Try Again",
      });
    }
    setCreateEventLoading(false);
  };

  // Update Event
  const handleUpdateEvent = async (id: string, eventData: EventPayload) => {
    try {
      const response = await updateEvent(id, eventData);
      if (response.success) {
        toast.success("Event updated!", {
          description: "Your event has been updated successfully!",
          duration: 3000,
        });
        fetchEventList();
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      console.error("Update event failed:", error);
      toast.error("Update failed", {
        description: "Could not Update Event. Try Again!",
      });
    }
  };

  // Delete Event
  const handleDeleteEvent = async (id: string) => {
    try {
      const response = await deleteEvent(id);
      if (response.success) {
        toast.success("Event deleted!", {
          description: response.message,
          duration: 3000,
        });
        fetchEventList();
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      console.error("Delete event failed:", error);
      toast.error("Delete failed", {
        description: "Could not Delete Event. Try Again!",
      });
    }
  };

  // Open Update Event Dialog
  const onUpdateEventClick = (event: Event) => {
    setEventBeingUpdated(event);
    setEditEventOpen(true);
  };

  // Open Delete Event Dialog
  const onDeleteEventClick = (event: Event) => {
    setEventBeingDeleted(event);
    setDeleteEventOpen(true);
  };

  // Handle Category Filter Change
  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCategory(e.target.value as "all" | "work" | "personal" |"sports");
  };

  // Fetch Events List after Adding or Updating
  const fetchEventList = async () => {
    if (setLoading) setLoading(true);
    try {
      const data = await getEvents();
      setEvents(data);
    } catch (error) {
      console.error("Error fetching events:", error);
      toast.error("Failed to fetch events", {
        description: "Could not Fetch Events. Try Again!",
      });
    } finally {
      if (setLoading) setLoading(false);
    }
  };

  // Fetch Events on Component Mount
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await getEvents();
        setEvents(data);
      } catch (error) {
        console.error("Error fetching events:", error);
        toast.error("Failed to fetch events", {
          description: "Could not Fetch Events. Try Again!",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter events based on selected category
  const filteredEvents =
    selectedCategory === "all"
      ? events
      : events.filter((event) => event.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-4xl mx-auto px-6 py-6">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Manage Your Events Simply
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Add, edit, delete, and organize your events by category. Keep track
            of all of your events in one place.
          </p>
        </div>

        {/* Add Event Button */}
        <div className="flex justify-center mb-16">
          <AddEventDialog
            onAddEvent={handleAddEvent}
            open={addEventOpen}
            setOpen={setAddEventOpen}
            loading={createEventLoading}
          />
        </div>

        {/* Events Section */}
        <div className="bg-white rounded-lg border p-6 mb-12">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Your Events</h3>
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <select
                className="text-sm border rounded px-2 py-1"
                onChange={handleCategoryChange}
              >
                <option value="all">All Categories</option>
                <option value="work">Work</option>
                <option value="personal">Personal</option>
                <option value="sports">Sports</option>
              </select>
            </div>
          </div>

          {/* Event List */}
          {!loading ? (
            filteredEvents.length > 0 ? (
              <EventList
                events={filteredEvents}
                onEdit={onUpdateEventClick}
                onDelete={onDeleteEventClick}
              />
            ) : (
              <div className="text-center text-gray-500">No events found.</div>
            )
          ) : (
            <div className="flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
            </div>
          )}

          {/* Update Event Dialog */}
          {eventBeingUpdated && (
            <UpdateEvent
              open={editEventOpen}
              setOpen={setEditEventOpen}
              event={eventBeingUpdated}
              onUpdateEvent={handleUpdateEvent}
              loading={createEventLoading}
            />
          )}

          {/* Delete Event Dialog */}
          {eventBeingDeleted && (
            <DeleteEvent
              open={deleteEventOpen}
              setOpen={setDeleteEventOpen}
              event={eventBeingDeleted}
              onDeleteEvent={handleDeleteEvent}
            />
          )}
        </div>
      </main>

      <Toaster />
    </div>
  );
}

export default LandingPage;
