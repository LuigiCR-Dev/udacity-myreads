import { SHELVES } from "../utils/utils";

const BookShelfChanger = ({ shelf, changeShelf }) => {
  const onChange = (event) => {
    event.preventDefault();
    changeShelf(event.target.value);
  };

  return (
    <div className="book-shelf-changer">
      <select value={shelf} onChange={onChange}>
        <option value="none" disabled>
          Move to...
        </option>
        {SHELVES.map((shelf) => (
          <option key={shelf.id} value={shelf.id}>
            {shelf.title}
          </option>
        ))}
        <option value="none">None</option>
      </select>
    </div>
  );
};

export default BookShelfChanger;
