const SearchInput = ({ query, updateQuery }) => {
  const onChange = (event) => {
    updateQuery(event.target.value);
  };

  return (
    <div className="search-books-input-wrapper">
      <input
        type="text"
        placeholder="Search by title, author, or ISBN"
        value={query}
        onChange={onChange}
      />
    </div>
  );
};

export default SearchInput;
