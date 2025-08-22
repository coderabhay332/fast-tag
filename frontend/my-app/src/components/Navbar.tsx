import { Link } from 'react-router-dom';

export default function Navbar() {
	return (
		<nav className="sticky top-0 z-10 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b">
			<div className="mx-auto max-w-5xl px-4">
				<div className="flex h-14 items-center justify-between">
					<Link to="/" className="font-semibold">Fastag</Link>
					<div className="flex items-center gap-4 text-sm">
						<Link to="/create" className="hover:underline">Create</Link>
						<Link to="/profile" className="hover:underline">Profile</Link>
						<Link to="/admin" className="hover:underline">Admin</Link>
					</div>
				</div>
			</div>
		</nav>
	);
}


