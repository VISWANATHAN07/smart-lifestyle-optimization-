import { LayoutDashboard, Activity, Moon, Utensils, Heart, User, LogOut, Footprints } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
        { icon: Activity, label: 'Activity', path: '/activities' },
        { icon: Moon, label: 'Sleep', path: '/sleep' },
        { icon: Utensils, label: 'Nutrition', path: '/nutrition' },
        { icon: Heart, label: 'Health', path: '/health' },
        { icon: Footprints, label: 'Steps', path: '/steps' },
    ];

    return (
        <div className="bg-[#16161A] w-[260px] h-full py-8 flex flex-col text-white border-r border-[#ffffff0a]">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-10 px-6 mt-4">
                <div className="relative w-8 h-8 flex items-center justify-center">
                    <div className="absolute top-0 right-0 w-4 h-4 bg-[#FF7A00] rounded-tr-lg rounded-bl-sm"></div>
                    <div className="absolute bottom-0 left-0 w-4 h-4 bg-white rounded-bl-lg rounded-tr-sm"></div>
                    <div className="absolute top-0 left-0 w-3 h-3 bg-white rounded-tl-lg"></div>
                </div>
                <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-[#FF7A00] to-[#FF2A5F] bg-clip-text text-transparent">
                    Lifestyle
                </h1>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1 pr-4">
                {navItems.map((item) => (
                    <NavLink
                        key={item.label}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-4 px-6 py-3.5 rounded-r-xl transition-all border-l-[3px] ${isActive
                                ? 'bg-gradient-to-r from-[#FF7A00]/15 to-transparent border-[#FF7A00] text-[#FF7A00] font-semibold'
                                : 'border-transparent text-gray-400 hover:text-white hover:bg-white/5'
                            }`
                        }
                    >
                        <item.icon size={20} strokeWidth={2} />
                        <span className="text-[14px]">{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            {/* Profile & Logout Section */}
            <div className="mt-auto flex flex-col space-y-1 px-4">
                <NavLink 
                    to="/profile"
                    className={({ isActive }) => 
                        `flex items-center gap-4 px-3 py-3 rounded-xl transition-colors ${isActive ? 'text-[#FF7A00] font-semibold' : 'text-gray-400 hover:text-white hover:bg-white/5'}`
                    }
                >
                    <User size={20} strokeWidth={2} />
                    <span className="text-[14px]">Profile</span>
                </NavLink>
                
                <button 
                    onClick={handleLogout}
                    className="flex items-center gap-4 px-3 py-3 rounded-xl transition-colors text-gray-400 hover:text-[#FF2A5F] hover:bg-white/5 w-full text-left"
                >
                    <LogOut size={20} strokeWidth={2} />
                    <span className="text-[14px]">Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
