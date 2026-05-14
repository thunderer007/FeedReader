import { useBookmarkStore } from "../store/useBookmarkStore";
import { useThemeStore } from "../store/useThemeStore";
import { Layers, Bookmark, CheckCircle2 } from "lucide-react";
import { NavLink } from "react-router-dom";

// DUMMY DATA
const categories = [
  { name: "Frontend", count: 14, color: "bg-blue-500" },
  { name: "CSS-Tricks", count: 3, color: "bg-red-500" },
  { name: "Smashing Mag", count: 4, color: "bg-red-600" },
  { name: "Josh Comeau", count: 2, color: "bg-purple-600" },
  { name: "Kent C. Dodds", count: 2, color: "bg-blue-600" },
  { name: "web.dev", count: 3, color: "bg-sky-500" },
  { name: "Design", count: 11, color: "bg-pink-500" },
  { name: "Sidebar.io", count: 5, color: "bg-purple-500" },
  { name: "NN Group", count: 2, color: "bg-green-500" },
  { name: "Figma Blog", count: 2, color: "bg-gray-800" },
  { name: "UX Collective", count: 2, color: "bg-blue-400" },
  { name: "Backend & DevOps", count: 8, color: "bg-orange-500" },
  { name: "General Tech", count: 6, color: "bg-indigo-500" },
  { name: "AI & ML", count: 8, color: "bg-violet-500" },
];

function Sidebar() {
  const savedArticles = useBookmarkStore((state) => state.savedArticles);
  const { theme, toggleTheme } = useThemeStore();
  return (
    <aside className="w-64 border-r border-base-200 bg-base-50 hidden md:flex flex-col shrink-0">
      <div className="p-3 space-y-1">
        <NavLink
          to="/"
          className={({ isActive }) => `
            w-full flex items-center justify-between px-3 py-2 rounded-md font-medium text-sm transition-colors
            ${isActive ? "bg-blue-50 text-blue-600" : "text-base-content/70 hover:bg-base-200/50"}
          `}
        >
          <div className="flex items-center gap-3">
            <Layers size={18} />
            <span>All Items</span>
          </div>
          <span className="font-semibold">47</span>
        </NavLink>

        <NavLink
          to="/saved"
          className={({ isActive }) => `
            w-full flex items-center justify-between px-3 py-2 rounded-md font-medium text-sm transition-colors
            ${isActive ? "bg-blue-50 text-blue-600" : "text-base-content/70 hover:bg-base-200/50"}
          `}
        >
          <div className="flex items-center gap-3">
            <Bookmark size={18} />
            <span>Saved</span>
          </div>
          <span className="text-xs font-bold">{savedArticles.length}</span>
        </NavLink>
      </div>

      <div className="divider my-0 px-4"></div>

      <div className="flex-1 overflow-y-auto p-3">
        <h3 className="text-xs font-semibold text-base-content/50 tracking-wider mb-3 px-3 uppercase">
          Categories
        </h3>
        <ul className="space-y-0.5">
          {categories.map((category) => (
            <li key={category.name}>
              <button className="w-full flex items-center justify-between px-3 py-1.5 text-base-content/70 hover:bg-base-200/50 rounded-md text-sm transition-colors group">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2 h-2 rounded-full ${category.color}`}
                  ></div>
                  <span className="group-hover:text-base-content transition-colors">
                    {category.name}
                  </span>
                </div>
                <span className="text-xs font-medium text-base-content/40 group-hover:text-base-content/60">
                  {category.count}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* SIDEBAR FOOTER */}
      <div className="p-4 border-t border-base-200 mt-auto">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-2 text-sm text-base-content/60">
            <CheckCircle2 size={16} className="text-green-500" />
            <span>All feeds healthy</span>
          </div>

          {/* DARK MODE TOGGLE BUTTON */}
          <input
            type="checkbox"
            className="toggle toggle-sm"
            checked={theme === "dark"}
            onChange={toggleTheme}
            title="Toggle dark mode"
          />
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
