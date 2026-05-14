import type { Article } from "../types";
import type { ViewMode } from "../store/useFeedStore";
import { useBookmarkStore } from "../store/useBookmarkStore";
import { Bookmark } from "lucide-react";

interface ArticleCardProps {
  article: Article;
  onClick: (article: Article) => void;
  viewMode: ViewMode;
}

function ArticleCard({ article, onClick, viewMode }: ArticleCardProps) {
  const savedArticles = useBookmarkStore((state) => state.savedArticles);
  const toggleBookmark = useBookmarkStore((state) => state.toggleBookmark);

  // CHECK IF ANY OF THE ARTICLE IS CURRENTLY BOOKMARKED
  const isSaved = savedArticles.some((a) => a.id === article.id);
  const containerClasses =
    viewMode === "grid"
      ? "flex flex-col gap-4 p-5 border border-base-200 rounded-xl bg-base-100 hover:shadow-md transition-all cursor-pointer group relative"
      : viewMode === "compact"
        ? "flex gap-4 py-3 px-5 border-b border-base-200 hover:bg-base-50 transition-colors cursor-pointer group relative items-center"
        : "flex gap-4 p-5 border-b border-base-200 hover:bg-base-50 transition-colors cursor-pointer group relative";
  return (
    <article onClick={() => onClick(article)} className={containerClasses}>
      {viewMode !== "grid" && (
        <div
          className={`shrink-0 ${viewMode === "compact" ? "pt-0" : "pt-1.5"}`}
        >
          <div
            className={`w-2 h-2 rounded-full ${article.isUnread ? "bg-blue-600" : "bg-transparent"}`}
          ></div>
        </div>
      )}

      <div
        className={`flex flex-col w-full pr-8 ${viewMode === "compact" ? "gap-0.5" : "gap-1.5"}`}
      >
        <div className="flex items-center gap-2 text-sm">
          <div
            className={`w-4 h-4 rounded-[3px] flex items-center justify-center text-[9px] font-bold text-white ${article.feedIconColor}`}
          >
            {article.feedTitle.charAt(0)}
          </div>
          <span className="font-medium text-base-content/70">
            {article.feedTitle}
          </span>
          <span className="text-base-content/30">•</span>
          <span className="text-base-content/50">{article.timeAgo}</span>
        </div>

        <h2
          className={`${viewMode === "compact" ? "text-base" : "text-lg"} font-bold text-base-content leading-tight group-hover:text-blue-600 transition-colors`}
        >
          {article.title}
        </h2>

        {viewMode !== "compact" && (
          <p className="text-base text-base-content/70 leading-relaxed line-clamp-2 mt-0.5">
            {article.snippet}
          </p>
        )}

        {viewMode !== "compact" && (
          <div className="mt-2">
            <span
              className={`px-2 py-0.5 rounded text-xs font-medium ${article.categoryColor}`}
            >
              {article.category}
            </span>
          </div>
        )}
      </div>

      {/* To Bookmark */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleBookmark(article);
        }}
        className={`absolute rounded-md hover:bg-base-200 text-base-content/50 hover:text-base-content transition-colors
          ${viewMode === "compact" ? "top-1/2 -translate-y-1/2 right-4 p-1.5" : "top-5 right-5 p-2"}
        `}
      >
        <Bookmark
          size={18}
          className={isSaved ? "fill-blue-500 text-blue-500" : ""}
        />
      </button>
    </article>
  );
}

export default ArticleCard;
