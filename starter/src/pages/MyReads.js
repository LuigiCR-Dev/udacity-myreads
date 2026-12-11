import { Link } from "react-router-dom";
import BookShelf from "../components/BookShelf";
import Header from "../components/Header";
import { SHELVES } from "../utils/utils";

const MyReads = ({ books, updateBook }) => {
  const groupedByShelf = (shelfId) => {
    return books.filter((b) => b.shelf === shelfId);
  };
  return (
    <div className="list-books">
      <Header title="My Reads" />
      <div className="list-books-content">
        <div>
          {SHELVES.map((shelf) => (
            <BookShelf
              key={shelf.id}
              title={shelf.title}
              books={groupedByShelf(shelf.id)}
              updateBook={updateBook}
            />
          ))}
        </div>
      </div>
      <div className="open-search">
        <Link to="/search">Add a book</Link>
      </div>
    </div>
  );
};

export default MyReads;
