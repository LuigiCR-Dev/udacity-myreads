import "./App.css";
import { useState } from "react";
import Search from "./dashboards/Search";
import MyReads from "./dashboards/MyReads";

function App() {
  const [showSearchPage, setShowSearchpage] = useState(false);

  return (
    <div className="app">
      {showSearchPage ? (
        <Search
          onBackClick={() => {
            setShowSearchpage(!showSearchPage);
          }}
        />
      ) : (
        <MyReads
          onSearchClick={() => {
            setShowSearchpage(!showSearchPage);
          }}
        />
      )}
    </div>
  );
}

export default App;
