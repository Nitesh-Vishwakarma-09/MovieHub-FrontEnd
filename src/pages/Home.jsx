
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Play, Clapperboard, ArrowRight } from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
    const [backendStatus, setBackendStatus] = useState("Checking...");

    useEffect(() => {
        fetch("http://localhost:5000/")
            .then((res) => res.text())
            .then((data) => setBackendStatus(data))
            .catch(() => setBackendStatus("Backend connection failed"));
    }, []);

    return (
        <div className="min-h-screen bg-black flex flex-col">

            {/* Navbar */}
            <Navbar />

            <main className="flex-1">

                {/* Hero Banner */}
                <section className="relative h-[600px] md:h-[680px] flex items-center overflow-hidden">

                    {/* Background Image */}
                    <img
                        src="/images/banner.jpg"
                        alt="MovieHub cinematic banner"
                        className="absolute inset-0 w-full h-full object-cover"
                    />

                    {/* Dark Overlay */}
                    <div className="absolute inset-0 bg-black opacity-60"></div>

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>

                    {/* Banner Content */}
                    <div className="relative z-10 max-w-7xl mx-auto w-full px-6 py-20">

                        <div className="max-w-3xl">

                            {/* Badge */}
                            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-600/40 text-red-400 px-4 py-2 rounded-full mb-6">

                                <Clapperboard size={18} />

                                <span className="text-sm font-medium tracking-wide">
                                    WELCOME TO MOVIEHUB
                                </span>

                            </div>

                            {/* Heading */}
                            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">

                                Your Universe of

                                <span className="block text-red-600">
                                    Movies Starts Here.
                                </span>

                            </h1>

                            {/* Description */}
                            <p className="text-gray-300 text-base md:text-xl leading-relaxed max-w-2xl mb-9">

                                Discover amazing movies, Hollywood blockbusters,
                                South Indian hits and your favourite web series
                                — all in one place.

                            </p>

                            {/* Buttons */}
                            <div className="flex flex-wrap gap-4">

                                <Link
                                    to="/movies"
                                    className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-7 py-3.5 rounded-lg transition duration-300"
                                >
                                    <Play size={19} fill="currentColor" />
                                    Explore Movies
                                </Link>

                                <Link
                                    to="/register"
                                    className="flex items-center gap-2 border border-white/40 hover:border-red-500 hover:bg-red-600/10 text-white font-semibold px-7 py-3.5 rounded-lg transition duration-300"
                                >
                                    Join MovieHub
                                    <ArrowRight size={19} />
                                </Link>

                            </div>
                        </div>

                    </div>

                </section>

                {/* Bottom Section */}
                <section className="text-center py-16 px-6">

                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">

                        Entertainment Knows No Limits.

                    </h2>

                    <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">

                        From thrilling action to unforgettable stories,
                        find your next favourite movie with MovieHub.

                    </p>

                </section>

            </main>

            {/* Footer */}
            <Footer />

        </div>
    );
}

export default Home;
