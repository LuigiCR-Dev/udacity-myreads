import Book from "./Book";

const BookGrid = ({ books, updateBook }) => {
  return (
    <ol className="books-grid">
      {books.map((item) => (
        <li key={item.id}>
          <Book book={item} updateBook={updateBook} />
        </li>
      ))}
    </ol>
  );
};

export default BookGrid;
