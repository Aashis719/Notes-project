import { Pin, Pencil, Trash2 } from "lucide-react";
const categoryStyles = {
  Study: {
    card: "bg-orange-100/90 ",
    pill: "bg-orange-200/90 text-orange-950",
  },
  Work: {
    card: "bg-amber-100/90 ",
    pill: "bg-amber-200/90 text-amber-950",
  },
  Ideas: {
    card: "bg-purple-100/90  ",
    pill: "bg-purple-200/90 text-purple-950",
  },
  Personal: {
    card: "bg-rose-100/90 ",
    pill: "bg-rose-200/90 text-rose-950",
  },
};

const defaultStyle = {
  card: "bg-white border-gray-200/80",
  pill: "bg-gray-100 text-gray-800",
};

export default function NoteCard({ note, onEdit, onDelete, onPin }) {
  const style = categoryStyles[note.category] || defaultStyle;
  const dateSource = note.updatedAt || note.createdAt;
  const formattedDate = dateSource
    ? (()=> {
      const date = new Date(dateSource);
      const now = new Date();

      const isToday =
        date.getFullYear() === now.getFullYear() &&
        date.getMonth() === now.getMonth() &&
        date.getDate() === now.getDate();

      if(isToday){
        return date.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12:true,
        })}
      else {
          return date.toLocaleDateString("en-US", {
	      month: "short",
	      day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        });
      }
       
    })()
    : "";

  return (
   <article
  onClick={() => onEdit(note)}
  className={`flex flex-col justify-between rounded-2xl p-5 sm:p-6 shadow-xs hover:shadow-md transition-all duration-200 min-h-[190px] cursor-pointer ${style.card}`}
>
      <div>
      <div className="flex justify-end items-center gap-1.5 mb-2">
  <button
    onClick={(e) => {
      e.stopPropagation();
      onPin(note.id);
    }}
    aria-label={note.pinned ? "Unpin note" : "Pin note"}
    className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
      note.pinned
        ? "text-gray-900  "
        : "text-gray-600 hover:text-gray-900 "
    }`}
  >
    <Pin
      size={16}
      fill={note.pinned ? "currentColor" : "none"}
    />
  </button>

  <button
    onClick={(e) => {
      e.stopPropagation();
      onEdit(note);
    }}
    aria-label="Edit note"
    className="p-1.5 rounded-lg text-gray-600 hover:text-gray-900  transition-colors cursor-pointer"
  >
    <Pencil size={16} />
  </button>

  <button
    onClick={(e) => {
      e.stopPropagation();
      onDelete(note.id);
    }}
    aria-label="Delete note"
    className="p-1.5 rounded-lg text-gray-600 hover:text-red-600  transition-colors cursor-pointer"
  >
    <Trash2 size={16} />
  </button>
</div>

        <h3 className="font-bold text-lg text-gray-900 leading-snug line-clamp-1">
          {note.title}
        </h3>

        <p className="text-sm text-gray-600 leading-relaxed mt-2 whitespace-pre-wrap line-clamp-3">
          {note.content}
        </p>
      </div>

      <div className="flex justify-between items-center mt-6">
      <span
  className={`text-xs font-medium px-3.5 py-1 rounded-full ${style.pill}`}
>
  {note.category}
</span>

        {formattedDate && (
          <span className="text-xs text-gray-500">
            {formattedDate}
          </span>
        )}
      </div>
    </article>
  );
}




