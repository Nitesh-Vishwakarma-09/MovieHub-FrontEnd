import { useState } from "react";
import Navbar from "../components/Navbar";
import MovieGrid from "../components/Moviegrid";
import MovieDetails from "../components/MovieDetail";
import Footer from "../components/Footer";

function Movies() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState("Home");

    return (
        <div className="min-h-screen bg-black">

            <Navbar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedCategory={selectedCategory}
                onCategoryChange={(category) => {
                    setSelectedCategory(category);
                    setSearchQuery("");
                }}
            />

            <main className="max-w-7xl mx-auto px-6 py-8">

                <div className="text-center py-6">
                    <h1 className="text-3xl font-bold text-white mb-2">
                        Explore Movie <span className="text-red-600">Hub</span> 🎬
                    </h1>

                    <p className="text-gray-400">
                        Discover your favourite movies.
                    </p>
                </div>

                <MovieGrid
                    searchQuery={searchQuery}
                    onMovieClick={setSelectedMovie}
                />

            </main>

            {selectedMovie && (
                <MovieDetails
                    movie={selectedMovie}
                    onClose={() => setSelectedMovie(null)}
                />
            )}

            <Footer />

        </div>
    );
}

export default Movies;