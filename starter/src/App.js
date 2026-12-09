import "./App.css";
import { useState } from "react";
import Search from "./pages/Search";
import MyReads from "./pages/MyReads";

function App() {
  const [showSearchPage, setShowSearchpage] = useState(false);

  return (
    <div className="app">
      {showSearchPage ? (
        <Search
          onBackClick={() => {
            setShowSearchpage(false);
          }}
        />
      ) : (
        <MyReads
          onSearchClick={() => {
            setShowSearchpage(true);
          }}
        />
      )}
    </div>
  );
}

export default App;
