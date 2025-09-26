import EventCard from "./EventCard";
import type { Event } from "@/types/EventType";

type Props = {
  events: Event[];
  onEdit: (event: Event) => void;
  onDelete: (event: Event) => void;
};

function EventList({ events, onEdit, onDelete }: Props) {
  return (
    <div className="space-y-3">
      {events.map((event,key) => (
        <EventCard
          key={key}
          event={event}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default EventList;
