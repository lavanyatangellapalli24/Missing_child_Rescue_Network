import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/home";
import UserDashboard from "./pages/user_dashboard";
import SearchChildren from "./pages/search_children";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/user-dashboard"
          element={<UserDashboard />}
        />

        <Route
          path="/search-children"
          element={<SearchChildren />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;