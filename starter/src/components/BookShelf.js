import BookGrid from "./BookGrid";

const BookShelf = ({ title, books, updateBook }) => {
  return (
    <div className="bookshelf">
      <h2 className="bookshelf-title">{title}</h2>
      <div className="bookshelf-books">
        <BookGrid books={books} updateBook={updateBook} />
      </div>
    </div>
  );
};

export default BookShelf;
