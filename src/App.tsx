import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ShowDetails from "./pages/ShowDetails";

const App = () => (
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shows/:id" element={<ShowDetails />} />
    </Routes>
);

export default App;
