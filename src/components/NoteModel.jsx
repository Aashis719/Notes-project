import { useState,useEffect,useRef } from "react";
import { X } from "lucide-react";

const categories = ["Personal", "Work", "Study", "Ideas"];

const categoryStyles = {
  Study: {
    modal: "bg-orange-100",
    pill: "bg-orange-200 text-orange-950",
  },
  Work: {
    modal: "bg-amber-100",
    pill: "bg-amber-200 text-amber-950",
  },
  Ideas: {
    modal: "bg-purple-100",
    pill: "bg-purple-200 text-purple-950",
  },
  Personal: {
    modal: "bg-rose-100",
    pill: "bg-rose-200 text-rose-950",
  },
};

export default function NoteModal({ open, note, onClose, onSave }) {
  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");
  const [category, setCategory] = useState(note?.category || "Personal");
  const titleInputRef = useRef(null);

useEffect(() => {
  if (open) {
    titleInputRef.current?.focus();
  }
}, [open]);

  if (!open) return null;

  const style = categoryStyles[category] || {
    modal: "bg-white",
    pill: "bg-gray-200 text-gray-900",
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() && !content.trim()) return;

    onSave({ title: title.trim() || "Untitled", content, category });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className={`rounded-2xl w-full max-w-lg p-6 shadow-xl transition-colors duration-200 ${style.modal}`}
      >
        <div className="flex justify-between items-center mb-4">
          <span className="text-xs font-medium uppercase tracking-wider text-gray-600">
            {note ? "Edit Note" : "New Note"}
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 -mr-1.5 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-black/5 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <input
          ref={titleInputRef}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="w-full bg-transparent text-xl font-bold text-gray-900 placeholder:text-gray-500/70 outline-none mb-3"
        />

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Start writing..."
          rows={8}
          className="w-full bg-transparent resize-none outline-none text-sm text-gray-800 leading-relaxed placeholder:text-gray-500/70 no-scrollbar"
        />

        <div className="flex flex-wrap items-center justify-between gap-3 mt-5 pt-4 border-t border-black/10">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`text-xs font-medium px-3 py-1 rounded-full transition cursor-pointer ${
                  category === cat
                    ? style.pill
                    : "bg-black/5 text-gray-700 hover:bg-black/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-black/5 rounded-lg transition-colors cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium shadow-xs hover:bg-gray-800 active:scale-[0.98] transition cursor-pointer"
            >
              Save Note
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
