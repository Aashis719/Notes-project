import NoteCard from "./NoteCard";
import { FileText } from "lucide-react";

export default function NotesGrid({
  notes,
  onEdit,
  onDelete,
  onPin,
}) {
  if (!notes.length) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-400 mb-4">
          <FileText size={26} strokeWidth={1.5} />
        </div>
        <h3 className="text-base font-medium text-gray-800">
          No notes found
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Create your first note to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
          onPin={onPin}
        />
      ))}
    </div>
  );
}

