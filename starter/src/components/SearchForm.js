import SearchInput from "./SearchInput";

const SearchForm = ({ onBackClick }) => {
  return (
    <div className="search-books-bar">
      <a className="close-search" onClick={onBackClick}>
        Close
      </a>
      <SearchInput />
    </div>
  );
};

export default SearchForm;
