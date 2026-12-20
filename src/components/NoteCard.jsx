import { Pin, Pencil, Trash2 } from "lucide-react";

export default function NoteCard({ note, onEdit, onDelete, onPin }) {
  return (
    <article className="border border-gray-200 rounded-xl p-4 hover:border-gray-300 transition">
      <div className="flex justify-between items-start">
        <h3 className="font-medium text-sm">{note.title}</h3>

        <button
          onClick={() => onPin(note.id)}
          className="text-gray-400 hover:text-gray-600"
        >
          <Pin
            size={16}
            fill={note.pinned ? "currentColor" : "none"}
            className={note.pinned ? "text-gray-600" : ""}
          />
        </button>
      </div>

      <p className="text-sm text-gray-500 mt-3 whitespace-pre-wrap line-clamp-4">
        {note.content}
      </p>

      <div className="flex justify-between items-center mt-5 pt-3 border-t border-gray-100">
        <span className="text-xs text-gray-400">
          {note.category}
        </span>

        <div className="flex gap-3">
          <button onClick={() => onEdit(note)}>
            <Pencil size={15} className="text-gray-400 hover:text-gray-800" />
          </button>

          <button onClick={() => onDelete(note.id)}>
            <Trash2 size={15} className="text-gray-400 hover:text-red-500" />
          </button>
        </div>
      </div>
    </article>
  );
}