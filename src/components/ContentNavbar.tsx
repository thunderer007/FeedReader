import {
  Menu,
  LayoutGrid,
  Rows3,
  ArrowDownWideNarrow,
  RefreshCw,
  ArrowUp,
} from "lucide-react";
import { useFeedStore } from "../store/useFeedStore";

function ContentNavbar() {
  const { viewMode, setViewMode, sortOrder, toggleSortOrder } = useFeedStore();
  return (
    <div className="flex flex-col shrink-0 w-full">
      <div className="flex items-center justify-between p-4 px-6 border-b border-base-200 bg-base-100">
        <div className="flex items-baseline gap-3">
          <h1 className="text-2xl font-bold text-base-content">All Items</h1>
          <span className="text-sm font-medium text-base-content/50">
            47 unread
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* View Toggles */}
          <div className="join border border-base-200">
            <button
              onClick={() => setViewMode("list")}
              className={`btn btn-sm join-item border-none px-3 ${viewMode === "list" ? "bg-base-300 text-base-content" : "bg-base-100 hover:bg-base-200 text-base-content/60"}`}
              title="List View"
            >
              <Menu size={16} />
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`btn btn-sm join-item border-none px-3 ${viewMode === "grid" ? "bg-base-300 text-base-content" : "bg-base-100 hover:bg-base-200 text-base-content/60"}`}
              title="Grid View"
            >
              <LayoutGrid size={16} />
            </button>
            <button
              onClick={() => setViewMode("compact")}
              className={`btn btn-sm join-item border-none px-3 ${viewMode === "compact" ? "bg-base-300 text-base-content" : "bg-base-100 hover:bg-base-200 text-base-content/60"}`}
              title="Compact View"
            >
              <Rows3 size={16} />
            </button>
          </div>

          <button
            onClick={toggleSortOrder}
            className="btn btn-sm bg-base-100 border-base-200 hover:bg-base-200 text-base-content/70 font-normal flex items-center gap-2 w-28 justify-center"
          >
            <ArrowDownWideNarrow
              size={14}
              className={`transition-transform duration-300 ${sortOrder === "oldest" ? "scale-y-[-1]" : ""}`}
            />
            {sortOrder === "newest" ? "Newest" : "Oldest"}
          </button>
          <button className="btn btn-sm bg-base-100 border-base-200 hover:bg-base-200 text-base-content/70 font-normal flex items-center gap-2">
            <RefreshCw size={14} />
            Refresh
          </button>
          <button className="btn btn-sm bg-base-100 border-base-200 hover:bg-base-200 text-base-content/70 font-normal">
            Mark all read
          </button>
        </div>
      </div>

      <button className="w-full py-2 bg-blue-50 hover:bg-blue-100 border-b border-blue-100 text-blue-600 text-sm font-medium flex items-center justify-center gap-2 transition-colors">
        <ArrowUp size={14} />5 new items since your last visit
      </button>
    </div>
  );
}

export default ContentNavbar;
