import { useMemo, useState } from "react";
import { Plus } from "lucide-react";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import NotesGrid from "./components/NotesGrid";
import NoteModal from "./components/NoteModel";
import useNotes from "./hooks/UseNotes";

export default function App() {
  const { notes, addNote, updateNote, deleteNote, togglePin } = useNotes();

  const [active, setActive] = useState("All Notes");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
    const [sidebarOpen, setSidebarOpen] = useState(false);

  const filteredNotes = useMemo(() => {
    return notes
      .filter((note) => active === "Pinned" ? note.pinned : true)
      .filter((note) =>
        `${note.title} ${note.content}`
          .toLowerCase()
          .includes(search.toLowerCase())
      )
      .sort((a, b) => Number(b.pinned) - Number(a.pinned));
  }, [notes, active, search]);

  const openNewNote = () => {
    setSelectedNote(null);
    setModalOpen(true);
  };

  const openEditNote = (note) => {
    setSelectedNote(note);
    setModalOpen(true);
  };

  const handleSave = (data) => {
    selectedNote
      ? updateNote(selectedNote.id, data)
      : addNote(data);
  };


  return (
   <div className="min-h-screen bg-gray-50/70 text-gray-900 antialiased">
      <Navbar 
      search={search} 
      setSearch={setSearch}
      onMenuClick={() => setSidebarOpen(true)}
      />

      <div className="flex">
        <Sidebar 
        active={active}
          setActive={setActive}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="flex-1 min-w-0 p-5 sm:p-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-6 sm:mb-8">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
                  {active}
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                  Manage your notes.
                </p>
              </div>

              <button
                onClick={openNewNote}
                className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-xs hover:bg-gray-800 active:scale-[0.98] transition cursor-pointer"
              >
                <Plus size={16} />
                New Note
              </button>
            </div>

            <NotesGrid
              notes={filteredNotes}
              onEdit={openEditNote}
              onDelete={deleteNote}
              onPin={togglePin}
            />
          </div>
        </main>
      </div>

      {modalOpen && (
        <NoteModal
          key={selectedNote?.id ?? "new"}
          open={modalOpen}
          note={selectedNote}
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
        />
      )}
    </div>


  );
}