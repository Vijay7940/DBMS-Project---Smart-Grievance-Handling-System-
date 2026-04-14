import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LogOut, User } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const isHome = location.pathname === '/';

    const handleScroll = (id) => {
        if (!isHome) {
            navigate(`/#${id}`);
        } else {
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <nav className="bg-primary text-white py-4 px-6 md:px-12 w-full sticky top-0 z-50">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                {/* Logo Section */}
                <Link to="/" className="flex items-center gap-3">
                    <div className="bg-secondary rounded text-white font-bold text-xl w-10 h-10 flex items-center justify-center shadow-soft">
                        C
                    </div>
                    <div>
                        <h1 className="text-xl font-bold tracking-wide leading-tight">CityVoice<br/><span className="text-xs font-normal tracking-wider opacity-80 uppercase">Smart City Initiative</span></h1>
                    </div>
                </Link>

                {/* Navigation Links */}
                <div className="hidden lg:flex items-center space-x-8 text-sm font-semibold tracking-wide">
                    {(!user || user.role !== 'admin') && (
                        <>
                            <Link to="/" className="hover:text-amber-300 transition-colors uppercase">Home</Link>
                            <button onClick={() => handleScroll('how-it-works')} className="hover:text-amber-300 transition-colors uppercase">How it works</button>
                            <button onClick={() => handleScroll('services')} className="hover:text-amber-300 transition-colors uppercase">Services</button>
                            <button onClick={() => handleScroll('stats')} className={`hover:text-amber-300 transition-all uppercase px-2 py-1 rounded ${location.hash === '#stats' ? 'text-secondary font-black border-b-2 border-secondary' : 'opacity-80 hover:opacity-100'}`}>Stats</button>
                            <button onClick={() => handleScroll('live')} className={`hover:text-amber-300 transition-all uppercase flex items-center gap-2 px-2 py-1 rounded ${location.hash === '#live' ? 'text-secondary font-black border-b-2 border-secondary' : 'opacity-80 hover:opacity-100'}`}>
                                <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div> Live Updates
                            </button>
                        </>
                    )}
                    
                    {!user ? (
                        <>
                            <Link to="/register" className="hover:text-amber-300 transition-colors uppercase">Sign Up</Link>
                            <Link to="/login" className="bg-secondary hover:bg-orange-500 text-white px-6 py-2.5 rounded-full transition-colors uppercase shadow-md">
                                Login
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link to={user.role === 'admin' ? '/admin' : '/citizen'} className="hover:text-amber-300 transition-colors uppercase">Dashboard</Link>
                            <span className="flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full">
                                <User size={16} /> {user.name}
                            </span>
                            <button onClick={handleLogout} className="flex items-center gap-1.5 bg-red-500/80 hover:bg-red-500 text-white px-5 py-2 rounded-full transition-colors uppercase text-xs shadow-md">
                                <LogOut size={16} /> Logout
                            </button>
                        </>
                    )}
                </div>
                
                {/* Mobile Menu Toggle (Simplified) */}
                <div className="lg:hidden flex items-center">
                   {user && (
                       <button onClick={handleLogout} className="text-white hover:text-red-200"><LogOut size={24}/></button>
                   )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
