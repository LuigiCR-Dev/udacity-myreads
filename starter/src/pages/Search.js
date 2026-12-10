import { useEffect, useState } from "react";
import BookGrid from "../components/BookGrid";
import Header from "../components/Header";
import SearchForm from "../components/SearchForm";
import * as BooksAPI from "../BooksAPI";

const Search = ({ books, onBackClick, updateBook }) => {
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const resultsWithShelf = searchResults.map((item) => {
    const bookInLibrary = books.find((b) => {
      return b.id === item.id;
    });
    return {
      ...item,
      shelf: bookInLibrary?.shelf || "none",
    };
  });

  const updateQuery = (queryString) => {
    setQuery(queryString);
  };

  useEffect(() => {
    let ignore = false;

    const searchBooks = async () => {
      const res = await BooksAPI.search(query);
      if (!ignore) setSearchResults(res);
    };

    if (query.trim().length > 2) {
      searchBooks();
    } else {
      setSearchResults([]);
    }

    return () => {
      ignore = true;
    };
  }, [query]);

  return (
    <>
      <Header title="My Reads - Search" />
      <div className="search-books">
        <SearchForm
          onBackClick={onBackClick}
          query={query}
          updateQuery={updateQuery}
        />
        <div className="search-books-results">
          <BookGrid books={resultsWithShelf} updateBook={updateBook} />
        </div>
      </div>
    </>
  );
};

export default Search;
