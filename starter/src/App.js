import "./App.css";
import { useEffect, useState } from "react";
import Search from "./pages/Search";
import MyReads from "./pages/MyReads";
import * as BooksAPI from "./BooksAPI";

function App() {
  const [showSearchPage, setShowSearchpage] = useState(false);
  const [allBooks, setAllBooks] = useState([]);

  const getBooks = async () => {
    const res = await BooksAPI.getAll();
    setAllBooks(res);
  };

  const updateBook = async (book, shelf) => {
    await BooksAPI.update(book, shelf);

    setAllBooks((prev) => {
      if (shelf === "none") {
        return prev.filter((b) => b.id !== book.id);
      }

      const isInLibrary = prev.some((b) => b.id === book.id);

      if (isInLibrary) {
        return prev.map((b) => {
          return b.id === book.id
            ? {
                ...b,
                shelf,
              }
            : b;
        });
      }

      return [...prev, { ...book, shelf }];
    });
  };

  useEffect(() => {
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
          updateBook={updateBook}
        />
      ) : (
        <MyReads
          books={allBooks}
          onSearchClick={() => {
            setShowSearchpage(true);
          }}
          updateBook={updateBook}
        />
      )}
    </div>
  );
}

export default App;
