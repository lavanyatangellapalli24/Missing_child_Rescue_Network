import { BrowserRouter, Routes, Route } from "react-router-dom";

import UserDashboard from "./pages/user_dashboard";
import SearchChildren from "./pages/search_children";
import ChildDetails from "./pages/child_details";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* User Dashboard */}
        <Route
          path="/user-dashboard"
          element={<UserDashboard />}
        />

        {/* Search Children */}
        <Route
          path="/search-children"
          element={<SearchChildren />}
        />

        {/* Child Details */}
        <Route
          path="/child/:caseId"
          element={<ChildDetails />}
        />

        {/* Default Page */}
        <Route
          path="*"
          element={<UserDashboard />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;