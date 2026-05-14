import { create } from "zustand";
import type { Article } from "../types";

interface BookmarkState {
  savedArticles: Article[];
  toggleBookmark: (article: Article) => void;
}

export const useBookmarkStore = create<BookmarkState>((set) => ({
  savedArticles: [],

  toggleBookmark: (article) =>
    set((state) => {
      const isSaved = state.savedArticles.some((a) => a.id === article.id);
      if (isSaved) {
        return {
          savedArticles: state.savedArticles.filter((a) => a.id !== article.id),
        };
      } else {
        return {
          savedArticles: [...state.savedArticles, article],
        };
      }
    }),
}));
