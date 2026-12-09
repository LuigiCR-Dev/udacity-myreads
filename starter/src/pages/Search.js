import BookGrid from "../components/BookGrid";
import Header from "../components/Header";
import SearchForm from "../components/SearchForm";

const Search = ({ onBackClick }) => {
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
