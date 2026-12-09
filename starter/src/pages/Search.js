import { useEffect, useState } from "react";
import BookGrid from "../components/BookGrid";
import Header from "../components/Header";
import SearchForm from "../components/SearchForm";
import * as BooksAPI from "../BooksAPI";

const Search = ({ onBackClick }) => {
  const [query, setQuery] = useState("Fitness");
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    const searchBooks = async () => {
      const res = await BooksAPI.search(query);
      setSearchResults(res);
    };
    searchBooks();
  }, [query]);

  return (
    <>
      <Header />
      <div className="search-books">
        <SearchForm onBackClick={onBackClick} />
        <div className="search-books-results">
          <BookGrid />
        </div>
      </div>
    </>
  );
};

export default Search;
