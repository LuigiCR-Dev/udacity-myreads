import SearchForm from "../components/SearchForm";

const Search = ({ onBackClick }) => {
  return (
    <div className="search-books">
      <SearchForm onBackClick={onBackClick} />
      <div className="search-books-results">
        <ol className="books-grid"></ol>
      </div>
    </div>
  );
};

export default Search;
