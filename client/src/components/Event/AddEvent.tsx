// AddEventDialog.tsx
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { EventCategory, EventPayload } from "@/types/EventType";
import { Loader2 } from "lucide-react";
import { DatePicker } from "../DatePicker";

type AddEventDialogProps = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  loading: boolean;
  onAddEvent: (event: EventPayload) => void;
};

export function AddEventDialog({
  open,
  setOpen,
  onAddEvent,
  loading,
}: AddEventDialogProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [category, setCategory] = useState<EventCategory>("work");

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) return; // prevent submitting without a date

    const newEvent: EventPayload = {
      title,
      description,
      date: date.toISOString().split("T")[0], // format to yyyy-mm-dd
      category,
    };
    onAddEvent(newEvent);

    // Reset form
    setTitle("");
    setDescription("");
    setDate(undefined);
    setCategory("work");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-green-600 hover:bg-green-700">
          + Add New Event
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit} className="space-y-6">
          <DialogHeader>
            <DialogTitle>Add New Event</DialogTitle>
            <DialogDescription>
              Fill out the details below to create a new event.
            </DialogDescription>
          </DialogHeader>

          {/* Title */}
          <div className="grid gap-3">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          {/* Description */}
          <div className="grid gap-3">
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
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
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as EventCategory)
              }
            >
              <option value="work">Work</option>
              <option value="personal">Personal</option>
              <option value="sports">Sports</option>
            </select>
          </div>

          <DialogFooter>
            <Button type="submit" className="bg-green-600 hover:bg-green-700">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
