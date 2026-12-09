import BookShelf from "../components/BookShelf";
import Header from "../components/Header";

const MyReads = ({ books, onSearchClick }) => {
  return (
    <div className="list-books">
      <Header title={"My Reads"} />
      <div className="list-books-content">
        <div>
          <BookShelf title={"All books"} books={books} />
          {/* <BookShelf />
          <BookShelf /> */}
        </div>
      </div>
      <div className="open-search">
        <a onClick={onSearchClick}>Add a book</a>
      </div>
    </div>
  );
};

export default MyReads;
