import BookShelf from "../components/BookShelf";
import Header from "../components/Header";

const MyReads = ({ books, onSearchClick }) => {
  const groupedByShelf = Object.groupBy(books, (item) => item.shelf);
  return (
    <div className="list-books">
      <Header title="My Reads" />
      <div className="list-books-content">
        <div>
          {Object.entries(groupedByShelf).map(([shelf, item]) => (
            <BookShelf key={shelf} title={shelf} books={item} />
          ))}
        </div>
      </div>
      <div className="open-search">
        <a onClick={onSearchClick}>Add a book</a>
      </div>
    </div>
  );
};

export default MyReads;
