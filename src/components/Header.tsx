import { Layout, Plus, Search } from "lucide-react";

function Header() {
  return (
    <header className="h-16 border-b border-base-200 bg-base-100 flex items-center justify-between px-4 shrink-0">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="bg-blue-600 text-white p-1.5 rounded-lg">
            <Layout size={20} strokeWidth={2.5} />
          </div>
          <span className="text-lg font-bold tracking-tight text-base-content">
            Frontpage
          </span>
        </div>

        {/* Nav Links - This is hidden on mobile */}
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
          <button className="px-3 py-1.5 rounded-md bg-base-200 text-base-content">
            Feed
          </button>
          <button className="px-3 py-1.5 rounded-md text-base-content/60 hover:bg-base-200/50 transition-colors">
            Digest
          </button>
          <button className="px-3 py-1.5 rounded-md text-base-content/60 hover:bg-base-200/50 transition-colors">
            Discover
          </button>
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <label className="input input-sm input-bordered flex items-center gap-2 w-64 bg-base-100 focus-within:outline-none focus-within:border-base-300 focus-within:ring-1 focus-within:ring-base-300">
          <Search size={14} className="text-base-content/50" />
          <input
            type="text"
            className="grow placeholder:text-base-content/40 font-normal"
            placeholder="Search articles..."
          />
          <kbd className="kbd kbd-sm text-[10px]">/</kbd>
        </label>

        <button className="btn btn-sm btn-square btn-ghost border border-base-200 text-base-content/70">
          <Plus size={18} />
        </button>

        <div className="avatar placeholder ml-1 cursor-pointer">
          <div className="bg-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-medium">
            MS
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
