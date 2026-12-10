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

  const addBook = async (book, shelf) => {
    updateBook(book, shelf);
    getBooks();
  };

  const updateBook = async (book, shelf) => {
    await BooksAPI.update(book, shelf);
    const updatedAllBooks = allBooks.map((b) =>
      b.id === book.id ? { ...b, shelf: shelf } : b,
    );

    setAllBooks(updatedAllBooks);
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
          updateBook={addBook}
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
