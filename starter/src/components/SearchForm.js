import { Link } from "react-router-dom";
import SearchInput from "./SearchInput";

const SearchForm = ({ query, updateQuery }) => {
  return (
    <div className="search-books-bar">
      <Link to="/" className="close-search">
        Close
      </Link>
      <SearchInput query={query} updateQuery={updateQuery} />
    </div>
  );
};

export default SearchForm;
