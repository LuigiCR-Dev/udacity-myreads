import { useEffect, useState } from "react";
import BookGrid from "../components/BookGrid";
import Header from "../components/Header";
import SearchForm from "../components/SearchForm";
import * as BooksAPI from "../BooksAPI";

const Search = ({ books, onBackClick }) => {
  const [query, setQuery] = useState("Finance");
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    const searchBooks = async () => {
      const res = await BooksAPI.search(query);
      const resultsWithShelf = res.map((item) => {
        const merged = books.find((b) => {
          return b.id === item.id;
        });
        return {
          ...item,
          shelf: merged?.shelf ? merged.shelf : "none",
        };
      });
      setSearchResults(resultsWithShelf);
    };

    if (query.trim().length > 2) {
      searchBooks();
    } else {
      setSearchResults([]);
    }
  }, [query]);

  return (
    <>
      <Header title="My Reads - Search" />
      <div className="search-books">
        <SearchForm onBackClick={onBackClick} />
        <div className="search-books-results">
          <BookGrid books={searchResults} />
        </div>
      </div>
    </>
  );
};

export default Search;
