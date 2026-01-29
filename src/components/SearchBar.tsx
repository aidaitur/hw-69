import { useState } from "react";
import { useAppDispatch } from "../app/hooks";
import { fetchShows } from "../store/showsThunks";
import Autocomplete from "./Autocomplete";

const SearchBar = () => {
    const [query, setQuery] = useState("");
    const dispatch = useAppDispatch();

    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setQuery(value);

        if (value.trim()) {
            dispatch(fetchShows(value));
        }
    };

    return (
        <div style={{ position: "relative" }}>
            <input
                type="text"
                value={query}
                onChange={onChange}
                placeholder="Search TV Show"
            />
            <Autocomplete />
        </div>
    );
};

export default SearchBar;
