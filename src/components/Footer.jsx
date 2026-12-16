import {
    Clapperboard,
    Mail,
    Heart,
    ArrowUp,
} from "lucide-react";

function Footer() {
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <footer className="bg-[#080808] text-gray-400 border-t border-red-900/40 mt-16">
            <div className="max-w-7xl mx-auto px-6 py-12">

                {/* Main Footer */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <Clapperboard size={30} className="text-red-600" />
                            <h2 className="text-2xl font-bold text-white">
                                Movie<span className="text-red-600">Hub</span>
                            </h2>
                        </div>

                        <p className="text-sm leading-7 text-gray-400">
                            Discover your favourite movies and web series.
                            Explore the world of entertainment with MovieHub.
                        </p>

                        <div className="flex gap-4 mt-5">
                            <a href="mailto:contact@moviehub.com"
                                className="hover:text-red-500 transition">
                                <Mail size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-5">
                            Quick Links
                        </h3>
                        <ul className="space-y-3 text-sm">
                            <li><a href="#" className="hover:text-red-500 transition">Home</a></li>
                            <li><a href="#movies" className="hover:text-red-500 transition">Movies</a></li>
                            <li><a href="#series" className="hover:text-red-500 transition">Web Series</a></li>
                            <li><a href="#about" className="hover:text-red-500 transition">About Us</a></li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-5">
                            Categories
                        </h3>
                        <ul className="space-y-3 text-sm">
                            <li><a href="#" className="hover:text-red-500 transition">Bollywood</a></li>
                            <li><a href="#" className="hover:text-red-500 transition">Hollywood</a></li>
                            <li><a href="#" className="hover:text-red-500 transition">South Indian</a></li>
                            <li><a href="#" className="hover:text-red-500 transition">Action & Thriller</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-5">
                            Get In Touch
                        </h3>
                        <p className="text-sm leading-6 mb-4">
                            Have suggestions or feedback? We'd love to hear from you.
                        </p>
                        <a
                            href="mailto:contact@moviehub.com"
                            className="inline-block bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition"
                        >
                            Contact Us
                        </a>

                        <button
                            onClick={scrollToTop}
                            className="flex items-center gap-2 mt-5 text-sm text-gray-400 hover:text-red-500 transition"
                        >
                            Back to Top <ArrowUp size={16} />
                        </button>
                    </div>
                </div>

                {/* Bottom Footer */}
                <div className="border-t border-red-900  mt-12 pt-6 flex flex-col md:flex-row items-center justify-center gap-4 text-sm">
                    <p>
                        © {new Date().getFullYear()} MovieHub. All rights reserved.
                    </p>
                </div>

            </div>
        </footer>
    );
}

export default Footer;