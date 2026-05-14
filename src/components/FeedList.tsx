import { useState } from "react";
import ArticleCard from "./ArticleCard";
import type { Article } from "../types";
import { useBookmarkStore } from "../store/useBookmarkStore";
import { useFeedStore } from "../store/useFeedStore";

function FeedList({ showSavedOnly = false }: { showSavedOnly?: boolean }) {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const savedArticles = useBookmarkStore((state) => state.savedArticles);

  const allArticles = useFeedStore((state) => state.articles);
  const viewMode = useFeedStore((state) => state.viewMode);
  const sortOrder = useFeedStore((state) => state.sortOrder);
  const baseArticles = showSavedOnly ? savedArticles : allArticles;

  const displayedArticles =
    sortOrder === "newest" ? baseArticles : [...baseArticles].reverse();
  // The Modal gets open when card is clicked
  const handleArticleClick = (article: Article) => {
    setSelectedArticle(article);
    (
      document.getElementById("article_modal") as HTMLDialogElement
    )?.showModal();
  };

  const listContainerClasses =
    viewMode === "grid"
      ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 p-6 w-full pb-20 bg-base-50"
      : "flex flex-col w-full pb-20";
  return (
    <>
      <div className={listContainerClasses}>
        {showSavedOnly && displayedArticles.length === 0 && (
          <div className="p-12 text-center text-base-content/50 flex flex-col items-center gap-3 col-span-full">
            <span className="text-4xl">📚</span>
            <p className="text-lg font-medium">No saved articles yet.</p>
          </div>
        )}

        {displayedArticles.map((article) => (
          <ArticleCard
            key={article.id}
            article={article}
            onClick={handleArticleClick}
            viewMode={viewMode}
          />
        ))}
      </div>

      <dialog id="article_modal" className="modal modal-bottom sm:modal-middle">
        <div className="modal-box max-w-3xl bg-base-100 h-[80vh] flex flex-col">
          <form
            method="dialog"
            className="flex justify-between items-start mb-6 shrink-0"
          >
            <div>
              <p className="text-sm font-semibold text-base-content/50 mb-2">
                {selectedArticle?.feedTitle} • {selectedArticle?.timeAgo}
              </p>
              <h3 className="font-bold text-2xl md:text-3xl text-base-content leading-tight">
                {selectedArticle?.title}
              </h3>
            </div>
            <button className="btn btn-sm btn-circle btn-ghost absolute right-4 top-4">
              ✕
            </button>
          </form>

          <div className="overflow-y-auto flex-1 pb-6">
            {selectedArticle && (
              <div
                className="prose prose-base sm:prose-lg text-base-content/80 max-w-none"
                dangerouslySetInnerHTML={{
                  __html:
                    selectedArticle.content || "<p>No content available.</p>",
                }}
              />
            )}
          </div>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
    </>
  );
}

export default FeedList;
