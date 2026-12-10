import SearchInput from "./SearchInput";

const SearchForm = ({ onBackClick, query, updateQuery }) => {
  return (
    <div className="search-books-bar">
      <a className="close-search" onClick={onBackClick}>
        Close
      </a>
      <SearchInput query={query} updateQuery={updateQuery} />
    </div>
  );
};

export default SearchForm;
