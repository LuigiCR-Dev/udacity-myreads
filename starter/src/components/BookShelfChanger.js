import { SHELVES } from "../utils/utils";

const BookShelfChanger = ({ shelf, changeShelf }) => {
  const onChange = (event) => {
    changeShelf(event.target.value);
  };

  return (
    <div className="book-shelf-changer">
      <select value={shelf} onChange={onChange}>
        <option value="none" disabled>
          Move to...
        </option>
        {SHELVES.map((s) => (
          <option key={s.id} value={s.id}>
            {s.title}
          </option>
        ))}
        <option value="none">None</option>
      </select>
    </div>
  );
};

export default BookShelfChanger;
