import Book from "./Book";

const BookGrid = ({ books }) => {
  return (
    <ol className="books-grid">
      {books?.map((item) => (
        <li key={item.id}>
          <Book book={item} />
        </li>
      ))}
    </ol>
  );
};

export default BookGrid;
