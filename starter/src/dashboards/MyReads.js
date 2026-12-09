import BookShelf from "../components/BookShelf";
import Header from "../components/Header";

const MyReads = ({ onSearchClick }) => {
  return (
    <div className="list-books">
      <Header />
      <div className="list-books-content">
        <div>
          <BookShelf />
          <BookShelf />
          <BookShelf />
        </div>
      </div>
      <div className="open-search">
        <a onClick={onSearchClick}>Add a book</a>
      </div>
    </div>
  );
};

export default MyReads;
