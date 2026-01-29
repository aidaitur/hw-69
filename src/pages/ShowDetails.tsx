import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchShowById } from "../store/showsThunks";
import { selectShow } from "../store/showsSlice";
import SearchBar from "../components/SearchBar";

const ShowDetails = () => {
    const { id } = useParams();
    const dispatch = useAppDispatch();
    const show = useAppSelector(selectShow);

    useEffect(() => {
        if (id) {
            dispatch(fetchShowById(id));
        }
    }, [dispatch, id]);

    if (!show) return null;

    return (
        <>
            <SearchBar />

            <h2>{show.name}</h2>
            {show.image && <img src={show.image.medium} />}
            <div dangerouslySetInnerHTML={{ __html: show.summary }} />
            <p>Genres: {show.genres.join(", ")}</p>
            <p>Rating: {show.rating?.average ?? "N/A"}</p>
        </>
    );
};

export default ShowDetails;
