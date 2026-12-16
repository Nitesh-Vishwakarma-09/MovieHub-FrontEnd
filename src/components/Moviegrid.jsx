import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";

function MovieGrid({
    searchQuery = "",
    selectedCategory = "Home",
    onMovieClick,
    onToggleFavorite,
    isFavorite,
}) {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const moviesPerPage = 10;

    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, selectedCategory]);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchMovies() {
            try {
                setLoading(true);
                setError("");

                const params = new URLSearchParams({
                    page: String(currentPage),
                    limit: String(moviesPerPage),
                });

                if (searchQuery.trim()) {
                    params.append("search", searchQuery.trim());
                }

                if (selectedCategory !== "Home") {
                    params.append("category", selectedCategory);
                }

                const response = await fetch(
                    `http://localhost:5000/api/movies?${params.toString()}`,
                    {
                        method: "GET",
                        credentials: "include",
                        signal: controller.signal,
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Failed to fetch movies");
                }

                if (!controller.signal.aborted) {
                    // Existing MovieDetails component compatibility
                    const formattedMovies = (data.movies || []).map((movie) => ({
                        ...movie,
                        imdbID: movie._id,
                        Title: movie.title,
                        Poster: movie.poster,
                        Year: movie.year,
                        imdbRating: movie.rating,
                    }));

                    setMovies(formattedMovies);
                    setTotalPages(data.totalPages || 1);
                }
            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err.message);
                    setMovies([]);
                    setTotalPages(1);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchMovies();

        return () => controller.abort();
    }, [searchQuery, selectedCategory, currentPage]);

    return (
        <section className="py-6">
            <h2 className="text-2xl font-bold text-white mb-6">
                {searchQuery.trim()
                    ? "Search Results"
                    : selectedCategory === "Home"
                        ? "Popular Movies"
                        : selectedCategory}
            </h2>

            {loading && (
                <p className="text-white text-center py-10">
                    Loading movies...
                </p>
            )}

            {error && !loading && (
                <p className="text-red-500 text-center py-10">
                    {error}
                </p>
            )}

            {!loading && !error && movies.length === 0 && (
                <p className="text-gray-400 text-center py-10">
                    No movies found.
                </p>
            )}

            {!loading && !error && movies.length > 0 && (
                <>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                        {movies.map((movie) => (
                            <MovieCard
                                key={movie._id}
                                movie={movie}
                                onMovieClick={onMovieClick}
                                onToggleFavorite={onToggleFavorite}
                                isFavorite={isFavorite}
                            />
                        ))}
                    </div>

                    {totalPages > 1 && (
                        <div className="flex justify-center items-center gap-4 mt-10">
                            <button
                                onClick={() => setCurrentPage((prev) => prev - 1)}
                                disabled={currentPage === 1 || loading}
                                className="px-5 py-2 rounded-lg bg-red-600 text-white disabled:bg-gray-700 disabled:text-gray-400"
                            >
                                Previous
                            </button>

                            <span className="text-white font-semibold">
                                Page {currentPage} of {totalPages}
                            </span>

                            <button
                                onClick={() => setCurrentPage((prev) => prev + 1)}
                                disabled={currentPage === totalPages || loading}
                                className="px-5 py-2 rounded-lg bg-red-600 text-white disabled:bg-gray-700 disabled:text-gray-400"
                            >
                                Next
                            </button>
                        </div>
                    )}
                </>
            )}
        </section>
    );
}

export default MovieGrid;