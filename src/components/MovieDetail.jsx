
import { X, Star, Calendar, Film } from "lucide-react";

function MovieDetails({ movie, onClose }) {
    if (!movie) return null;

    return (
        <div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 overflow-y-auto"
            onClick={onClose}
        >
            <div
                className="relative bg-[#111] border border-red-800 rounded-xl max-w-4xl w-full my-auto p-6 text-white"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-red-500"
                >
                    <X size={28} />
                </button>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* Poster */}
                    <div className="md:col-span-1">
                        <img
                            src={
                                movie.poster ||
                                "https://placehold.co/300x450?text=No+Poster"
                            }
                            alt={movie.title}
                            className="w-full rounded-lg shadow-lg"
                        />
                    </div>

                    {/* Movie Information */}
                    <div className="md:col-span-2">

                        <h2 className="text-3xl font-bold underline mb-3">
                            {movie.title}
                        </h2>

                        {/* Movie Metadata */}
                        <div className="flex flex-wrap gap-4 text-gray-400 text-sm mb-5">

                            <span className="flex items-center gap-1">
                                <Calendar size={16} />
                                {movie.year}
                            </span>

                            <span className="flex items-center gap-1">
                                <Film size={16} />
                                {movie.type === "series" ? "Web Series" : "Movie"}
                            </span>

                            <span className="text-red-400">
                                {movie.category}
                            </span>

                        </div>

                        {/* Rating */}
                        <div className="flex items-center gap-2 text-yellow-400 mb-5">
                            <Star size={22} fill="currentColor" />

                            <span className="text-xl font-bold">
                                {movie.rating || "N/A"}/10
                            </span>

                            <span className="text-gray-400 text-sm">
                                IMDb Rating
                            </span>
                        </div>

                        {/* Genre */}
                        <div className="flex flex-wrap gap-2 mb-5">
                            {movie.genre?.map((item, index) => (
                                <span
                                    key={index}
                                    className="bg-red-600/20 border border-red-600/40 text-red-400 px-3 py-1 rounded-full text-xs"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>

                        {/* Story */}
                        <h3 className="text-red-500 font-semibold mb-2">
                            Story
                        </h3>

                        <p className="text-gray-300 leading-relaxed mb-5">
                            {movie.description || "No description available."}
                        </p>

                        {/* Additional Information */}
                        <div className="space-y-3 text-sm">

                            <p>
                                <span className="text-red-500 font-semibold">
                                    Language:{" "}
                                </span>
                                {movie.language || "N/A"}
                            </p>

                            <p>
                                <span className="text-red-500 font-semibold">
                                    Category:{" "}
                                </span>
                                {movie.category || "N/A"}
                            </p>

                            <p>
                                <span className="text-red-500 font-semibold">
                                    Movie ID:{" "}
                                </span>
                                {movie._id || "N/A"}
                            </p>

                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default MovieDetails;
