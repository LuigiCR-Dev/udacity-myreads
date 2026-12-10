import BookShelfChanger from "./BookShelfChanger";

const Book = ({ book }) => {
  return (
    <div className="book">
      <div className="book-top">
        <div
          className="book-cover"
          style={{
            width: 128,
            height: 193,
            backgroundImage:
              book.imageLinks && `url("${book.imageLinks.thumbnail}")`,
          }}
        ></div>
        <BookShelfChanger shelf={book.shelf} />
      </div>
      <div className="book-title">{book.title}</div>
      {book.authors?.map((author) => (
        <div key={author} className="book-authors">
          {author}
        </div>
      ))}
    </div>
  );
};

export default Book;
