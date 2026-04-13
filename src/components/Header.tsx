import React from "react";
import { Link } from "react-router-dom";

const Header: React.FC = () => {
	return (
		<header className="bg-white shadow-sm">
			<div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
				<div className="flex items-center gap-3">
					<Link to="/" className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
						C
					</Link>
					<span className="text-xl font-semibold text-gray-800">CryptoApp</span>
				</div>

				<nav>
					<ul className="flex items-center gap-6 text-gray-700">
						<li>
							<Link to="/" className="hover:text-indigo-600">Overview</Link>
						</li>
						<li>
							<Link to="/watchList" className="hover:text-indigo-600">Watchlist</Link>
						</li>
					</ul>
				</nav>
			</div>
		</header>
	);
};

export default Header;
