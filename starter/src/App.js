import "./App.css";
import { useEffect, useState } from "react";
import Search from "./pages/Search";
import MyReads from "./pages/MyReads";
import * as BooksAPI from "./BooksAPI";

function App() {
  const [showSearchPage, setShowSearchpage] = useState(false);
  const [allBooks, setAllBooks] = useState([]);

  useEffect(() => {
    const getBooks = async () => {
      const res = await BooksAPI.getAll();
      setAllBooks(res);
    };

    getBooks();
  }, []);

  return (
    <div className="app">
      {showSearchPage ? (
        <Search
          books={allBooks}
          onBackClick={() => {
            setShowSearchpage(false);
          }}
        />
      ) : (
        <MyReads
          books={allBooks}
          onSearchClick={() => {
            setShowSearchpage(true);
          }}
        />
      )}
    </div>
  );
}

export default App;
