import { Link } from "react-router-dom";
import { useAppSelector } from "../app/hooks";
import { selectSearchResults } from "../store/showsSlice";

const Autocomplete = () => {
    const results = useAppSelector(selectSearchResults);

    if (!results.length) return null;

    return (
        <div className="position-absolute w-100 bg-white border">
            {results.map(({ show }) => (
                <Link
                    key={show.id}
                    to={`/shows/${show.id}`}
                    className="d-block px-3 py-2 text-decoration-none text-dark"
                >
                    {show.name}
                </Link>
            ))}
        </div>
    );
};

export default Autocomplete;
