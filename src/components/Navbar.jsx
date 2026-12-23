import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="sticky top-0 z-10 border-b border-slate-200 bg-white">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                <Link to="/" className="text-lg font-bold text-slate-900">
                    My Portfolio
                </Link>

                <ul className="flex items-center gap-6 text-sm font-medium text-slate-700">
                    <li>
                        <Link to="/" className="transition hover:text-indigo-600">
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link to="/about" className="transition hover:text-indigo-600">
                            About
                        </Link>
                    </li>
                    <li>
                        <Link to="/portfolio" className="transition hover:text-indigo-600">
                            Portfolio
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
}

export default Navbar;