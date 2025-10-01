import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import MovieList from "./pages/Profile";
import Popular from "./pages/Popular";
import MovieSearch from "./pages/Search";
import MovieDetailsPage from "./pages/MovieDetailsPage";
import Login from "./pages/Auth/Login";
import SignUp from "./pages/Auth/Signup";
import './App.css';

function App() {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<MovieList />} />
          <Route path="/popular" element={<Popular />} />
          <Route path="/search" element={<MovieSearch />} />
          <Route path="/movie/:id" element={<MovieDetailsPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
