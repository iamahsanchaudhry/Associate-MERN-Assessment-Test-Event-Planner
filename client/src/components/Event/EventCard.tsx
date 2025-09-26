import { Button } from "@/components/ui/button";
import type { Event } from "@/types/EventType";
import { Edit } from "lucide-react";

type Props = {
  event: Event;
  onEdit: (event: Event) => void;
  onDelete: (event: Event) => void;
};

function EventCard({ event, onEdit, onDelete }: Props) {
  return (
    <div
      className={`flex justify-between items-center p-4 rounded-lg border ${
        event.category === "work"
          ? "bg-blue-50"
          : event.category === "personal"
          ? "bg-green-50"
          : event.category === "sports"
          ? "bg-yellow-50"
          : "bg-gray-50"
      }`}
    >
      <div>
        <h4 className="font-medium">{event.title}</h4>
        <p className="text-sm text-gray-600">{event.description}</p>
        <div className="flex items-center space-x-4 mt-2 text-sm">
          <span className="text-gray-600">
            {new Date(event.date).toLocaleDateString("en-GB")}
          </span>
          <span
            className={`px-2 py-1 rounded-full text-xs ${
              event.category === "work"
                ? "bg-blue-100 text-blue-700"
                : event.category === "personal"
                ? "bg-green-100 text-green-700"
                : event.category === "sports"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
          </span>
        </div>
      </div>

      <div className="flex space-x-1">
        <Button
          size="sm"
          variant="ghost"
          className="h-8 w-8 p-0"
          onClick={() => onEdit(event)}
        >
          <Edit className="w-4 h-4 text-blue-600" />
        </Button>
        <Button
          size="sm"
          variant="ghost"
          className="h-8 w-8 p-0 hover:bg-red-50"
          onClick={() => onDelete(event)}
        >
          <svg
            className="w-4 h-4 text-red-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </Button>
      </div>
    </div>
  );
}

export default EventCard;
