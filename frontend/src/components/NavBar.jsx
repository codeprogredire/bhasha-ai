import { Link } from 'react-router-dom';

function NavBar() {
    return (
        <div className="flex justify-between items-center p-6 bg-blue-500">
            <div>
                <Link to="/" className="text-2xl font-bold text-white">
                    Bhasha AI
                </Link>
            </div>

            <div>
                <Link to="/about" className="text-white text-2xl font-bold">
                    About
                </Link>
            </div>
        </div>
    );
}

export default NavBar;