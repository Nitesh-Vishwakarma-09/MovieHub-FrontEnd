
import {
    Menu,
    X,
    Search,
    Clapperboard,
    LogIn,
    UserPlus,
    LogOut,
    User
} from "lucide-react";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar({
    searchQuery = "",
    setSearchQuery,
    onCategoryChange
}) {
    const [isOpen, setIsOpen] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const categories = [
        "Home",
        "Web Series",
        "Hollywood",
        "South"
    ];

    const handleCategory = (category) => {
        if (onCategoryChange) {
            onCategoryChange(category);
        }

        setIsOpen(false);
    };

    const handleLogout = async () => {
        try {
            setLoggingOut(true);
            await logout();
            setIsOpen(false);
            navigate("/login");
        } catch (error) {
            alert(error.message || "Logout failed");
        } finally {
            setLoggingOut(false);
        }
    };

    return (
        <nav className="bg-black text-white shadow-lg border-b border-red-900">

            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">

                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 shrink-0">
                    <Clapperboard className="text-red-600" size={30} />

                    <h1 className="text-2xl font-bold">
                        Movie<span className="text-red-600">Hub</span>
                    </h1>
                </Link>

                {/* Categories */}
                <ul className="hidden lg:flex items-center gap-6">
                    {categories.map((category) => (
                        <li key={category}>
                            <button
                                onClick={() => handleCategory(category)}
                                className="text-gray-300 hover:text-red-500 transition duration-300"
                            >
                                {category}
                            </button>
                        </li>
                    ))}
                </ul>

                {/* Search */}
                {setSearchQuery && (
                    <div className="hidden md:flex items-center bg-black border border-red-700 rounded-lg px-3 py-2">
                        <input
                            type="text"
                            placeholder="Search movies..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-transparent outline-none text-white placeholder-gray-400 w-40 lg:w-48"
                        />

                        <Search size={20} className="text-gray-400" />
                    </div>
                )}

                {/* Authentication */}
                <div className="hidden md:flex items-center gap-3">

                    {isAuthenticated ? (
                        <>
                            <span className="flex items-center gap-2 text-gray-300 text-sm">
                                <User size={17} />
                                {user?.name}
                            </span>

                            <button
                                onClick={handleLogout}
                                disabled={loggingOut}
                                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 disabled:opacity-50 px-4 py-2 rounded-lg transition"
                            >
                                <LogOut size={17} />
                                {loggingOut ? "Logging out..." : "Logout"}
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className="flex items-center gap-2 border border-red-600 hover:bg-red-600 px-4 py-2 rounded-lg transition"
                            >
                                <LogIn size={17} />
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition"
                            >
                                <UserPlus size={17} />
                                Register
                            </Link>
                        </>
                    )}

                </div>

                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden text-white"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                    aria-expanded={isOpen}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="lg:hidden px-6 pb-5 space-y-5">

                    <ul className="flex flex-col gap-4">
                        {categories.map((category) => (
                            <li key={category}>
                                <button
                                    onClick={() => handleCategory(category)}
                                    className="text-gray-300 hover:text-red-500 transition"
                                >
                                    {category}
                                </button>
                            </li>
                        ))}
                    </ul>

                    {/* Mobile Search */}
                    {setSearchQuery && (
                        <div className="flex items-center bg-black border border-red-700 rounded-lg px-3 py-2">
                            <input
                                type="text"
                                placeholder="Search movies..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="bg-transparent outline-none text-white placeholder-gray-400 w-full"
                            />

                            <Search size={20} className="text-gray-400" />
                        </div>
                    )}

                    {/* Mobile Authentication */}
                    <div className="flex flex-col gap-3 border-t border-red-900 pt-4">

                        {isAuthenticated ? (
                            <>
                                <p className="text-gray-300 flex items-center hover:text-red-600 gap-2">
                                    <User size={17} />
                                    Welcome, {user?.name}
                                </p>

                                <button
                                    onClick={handleLogout}
                                    disabled={loggingOut}
                                    className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 disabled:opacity-50 px-4 py-2 rounded-lg"
                                >
                                    <LogOut size={17} />
                                    {loggingOut ? "Logging out..." : "Logout"}
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center justify-center gap-2 border border-red-600 px-4 py-2 rounded-lg"
                                >
                                    <LogIn size={17} />
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center justify-center gap-2 bg-red-600 px-4 py-2 rounded-lg"
                                >
                                    <UserPlus size={17} />
                                    Register
                                </Link>
                            </>
                        )}

                    </div>

                </div>
            )}

        </nav>
    );
}

export default Navbar;
