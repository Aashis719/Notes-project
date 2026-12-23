import { Search, Menu } from "lucide-react";

export default function Navbar({ search, setSearch, onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 h-16 bg-white/90 backdrop-blur-sm border-b border-gray-200/80 flex items-center justify-between sm:justify-start gap-4 sm:gap-10 px-4 sm:px-6">
      <div className="flex items-center gap-1 sm:gap-1 sm:w-48 shrink-0">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open menu"
          className="sm:hidden p-1.5 -ml-1.5 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <Menu size={20} />
        </button>

        <div className="w-8 h-8  text-white flex items-center justify-center">
           <img src="/logo/iconnotes.png" className="w-8 h-8" alt="iconlogo/">
        
        </img>
        </div>
        <span className="font-semibold text-sm tracking-tight text-gray-900">
          PutNotes
        </span>
      </div>

      <div className="flex items-center gap-2  border border-gray-200/90 rounded-lg px-3 py-1.5 w-44 sm:w-72 focus-within:bg-white focus-within:border-gray-400 transition">
        <Search size={15} className="text-gray-400 shrink-0" />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search notes..."
          className="w-full bg-transparent text-sm text-gray-800 placeholder:text-gray-400 outline-none"
        />
      </div>
    </header>
  );
}