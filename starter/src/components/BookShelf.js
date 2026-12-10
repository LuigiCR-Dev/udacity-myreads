import { separateCamelCase } from "../utils/utils";
import BookGrid from "./BookGrid";

const BookShelf = ({ title, books, updateBook }) => {
  const shelfTitle = separateCamelCase(title);

  return (
    <div className="bookshelf">
      <h2 className="bookshelf-title">{shelfTitle}</h2>
      <div className="bookshelf-books">
        <BookGrid books={books} updateBook={updateBook} />
      </div>
    </div>
  );
};

export default BookShelf;
