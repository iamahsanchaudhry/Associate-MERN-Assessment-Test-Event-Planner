// src/components/Event/EditEventDialog.tsx
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Event, EventCategory, EventPayload } from "@/types/EventType";
import { Loader2 } from "lucide-react";
import { DatePicker } from "../DatePicker";

type UpdateEventProps = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  event: Event | null;
  loading: boolean;
  onUpdateEvent: (id: string, event: EventPayload) => void;
};

export function UpdateEvent({
  open,
  setOpen,
  event,
  loading,
  onUpdateEvent,
}: UpdateEventProps) {
  const [eventData, setEventData] = useState<EventPayload>({
    title: "",
    description: "",
    date: "",
    category: "work",
  });
  const [date, setDate] = useState<Date | undefined>();

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  useEffect(() => {
    if (event) {
      setEventData({
        title: event.title,
        description: event.description,
        date: event.date.split("T")[0], // yyyy-mm-dd
        category: event.category,
      });
      setDate(new Date(event.date));
    }
  }, [event]);

  const handleChange = (field: keyof EventPayload, value: string) => {
    setEventData((prev) => ({
      ...prev,
      [field]: field === "category" ? (value as EventCategory) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!event) return;

    onUpdateEvent(event._id, eventData);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit} className="space-y-6">
          <DialogHeader>
            <DialogTitle>Edit Event</DialogTitle>
            <DialogDescription>
              Update your event details below.
            </DialogDescription>
          </DialogHeader>

          {/* Title */}
          <div className="grid gap-3">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={eventData.title}
              onChange={(e) => handleChange("title", e.target.value)}
              required
            />
          </div>

          {/* Description */}
          <div className="grid gap-3">
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              value={eventData.description}
              onChange={(e) => handleChange("description", e.target.value)}
            />
          </div>

          {/* Date */}
          <div className="grid gap-3">
            <Label htmlFor="date">Date</Label>
            <DatePicker date={date} setDate={setDate} />
          </div>

          {/* Category */}
          <div className="grid gap-3">
            <Label htmlFor="category">Category</Label>
            <select
              id="category"
              className="border rounded px-2 py-2"
              value={eventData.category}
              onChange={(e) => handleChange("category", e.target.value)}
            >
              <option value="work">Work</option>
              <option value="personal">Personal</option>
              <option value="sports">Sports</option>
            </select>
          </div>

          <DialogFooter>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4, animate-spin" />
                  Updating...
                </>
              ) : (
                "Update"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
