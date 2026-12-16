import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/login";
import Register from "./pages/Register";
import Movies from "./pages/Movies";

import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";

function App() {
  return (
    <Routes>

      {/* Public Home */}
      <Route path="/" element={<Home />} />

      {/* Guest Only Routes */}
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/movies" element={<Movies />} />
      </Route>

      {/* 404 Page */}
      <Route
        path="*"
        element={
          <div className="min-h-screen bg-black text-white flex items-center justify-center flex-col">
            <h1 className="text-6xl font-bold text-red-600">404</h1>
            <p className="text-gray-400 mt-3">Page Not Found</p>
            <a href="/" className="text-red-500 mt-5 hover:underline">
              Back to Home
            </a>
          </div>
        }
      />

    </Routes>
  );
}

export default App;