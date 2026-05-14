import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import ContentNavbar from "./components/ContentNavbar";
import FeedList from "./components/FeedList";
import { useThemeStore } from "./store/useThemeStore";

const FeedContainer = () => (
  <main className="flex-1 flex flex-col bg-base-100 overflow-hidden relative">
    <ContentNavbar />

    <div className="flex-1 overflow-y-auto">
      <div className="w-full">
        <Routes>
          <Route path="/" element={<FeedList />} />
          <Route path="/saved" element={<FeedList showSavedOnly={true} />} />
        </Routes>
      </div>
    </div>
  </main>
);

function App() {
  const theme = useThemeStore((state) => state.theme);
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);
  return (
    <div className="h-screen w-full flex flex-col overflow-hidden text-base-content font-sans">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <FeedContainer />
      </div>
    </div>
  );
}

export default App;
