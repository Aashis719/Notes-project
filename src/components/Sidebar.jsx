import { FileText, Pin, X } from "lucide-react";

const items = [
  { name: "All Notes", icon: FileText },
  { name: "Pinned", icon: Pin },
];

export default function Sidebar({ active, setActive, open, onClose }) {
  const handleSelect = (name) => {
    setActive(name);
    onClose();
  };

  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[1px] sm:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-60 bg-white border-r border-gray-200/80 p-4 transition-transform duration-200 sm:static sm:z-auto sm:w-56 sm:shrink-0 sm:min-h-[calc(100vh-4rem)] sm:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-4 sm:hidden">
          <span className="font-semibold text-sm text-gray-900">Menu</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="p-1.5 -mr-1.5 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="space-y-1">
          {items.map(({ name, icon: Icon }) => (
            <button
              key={name}
              onClick={() => handleSelect(name)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                active === name
                  ? "bg-gray-100 text-gray-900 font-medium"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <Icon
                size={17}
                className={active === name ? "text-gray-900" : "text-gray-400"}
              />
              {name}
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
}

