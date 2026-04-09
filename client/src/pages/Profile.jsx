import { useState, useEffect } from 'react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Mail, Calendar, Ruler, Weight, MapPin, Save, LogOut, Edit } from 'lucide-react';

const Profile = () => {
    const { user, logout, updateUser } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        age: '',
        weight: '',
        height: '',
        location: '',
        gender: ''
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    useEffect(() => {
        if (user) {
            setFormData({
                username: user.username || '',
                email: user.email || '',
                age: user.age || '',
                weight: user.weight || '',
                height: user.height || '',
                location: user.location || '',
                gender: user.gender || ''
            });
        }
    }, [user]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);
        try {
            // Note: In a real app, update logic would go here. 
            // For now, we'll just simulate a success since auth.js register handles initial data.
            // A dedicated update profile endpoint would be needed in server/routes/user.js

            // Update profile via API
            const res = await api.put('/user/profile', formData);
            if (updateUser) {
                updateUser(res.data);
            }

            setMessage({ type: 'success', text: 'Profile updated successfully!' });
            setIsEditing(false);
        } catch (err) {
            setMessage({ type: 'error', text: 'Failed to update profile.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-1">
                My Profile
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Profile Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass-card p-8 rounded-2xl flex flex-col items-center text-center space-y-4 h-fit"
                >
                    <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-4xl font-bold">
                        {user?.username?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold">{user?.username}</h2>
                        <p className="text-muted-foreground">{user?.email}</p>
                    </div>
                    <div className="w-full pt-6 border-t border-white/10">
                        <div className="grid grid-cols-2 gap-4 text-center">
                            <div>
                                <p className="text-2xl font-bold">{user?.streak || 0}</p>
                                <p className="text-xs text-muted-foreground uppercase tracking-wider">Day Streak</p>
                            </div>
                            <div>
                                <p className="text-2xl font-bold">Level 1</p>
                                <p className="text-xs text-muted-foreground uppercase tracking-wider">Status</p>
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={logout}
                        className="w-full py-2 mt-4 flex items-center justify-center space-x-2 bg-red-500/10 text-red-500 hover:bg-red-500/20 rounded-lg transition-colors"
                    >
                        <LogOut size={18} />
                        <span>Sign Out</span>
                    </button>
                </motion.div>

                {/* Edit Form */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="md:col-span-2 glass-card p-8 rounded-2xl"
                >
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold">Personal Details</h3>
                        <span className="text-xs px-2 py-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                            Member since {new Date(user?.createdAt).getFullYear()}
                        </span>
                    </div>

                    {message && (
                        <div className={`p-4 mb-6 rounded-lg ${message.type === 'success' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                            {message.text}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="flex items-center space-x-2 text-sm font-medium text-muted-foreground">
                                    <User size={16} /> <span>Username</span>
                                </label>
                                <input
                                    type="text"
                                    value={formData.username}
                                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                    disabled={!isEditing}
                                    className={`w-full p-3 rounded-xl outline-none transition-all ${isEditing ? 'bg-white border border-gray-300 focus:ring-2 focus:ring-[#FF7A00]/50' : 'bg-gray-50 border border-gray-200 cursor-not-allowed opacity-75'}`}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="flex items-center space-x-2 text-sm font-medium text-muted-foreground">
                                    <Mail size={16} /> <span>Email</span>
                                </label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    className="w-full p-3 rounded-xl bg-gray-50 border border-gray-200 cursor-not-allowed opacity-75"
                                    disabled
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="flex items-center space-x-2 text-sm font-medium text-muted-foreground">
                                    <Calendar size={16} /> <span>Age</span>
                                </label>
                                <input
                                    type="number"
                                    value={formData.age}
                                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                    disabled={!isEditing}
                                    className={`w-full p-3 rounded-xl outline-none transition-all ${isEditing ? 'bg-white border border-gray-300 focus:ring-2 focus:ring-[#FF7A00]/50' : 'bg-gray-50 border border-gray-200 cursor-not-allowed opacity-75'}`}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="flex items-center space-x-2 text-sm font-medium text-muted-foreground">
                                    <MapPin size={16} /> <span>Location</span>
                                </label>
                                <input
                                    type="text"
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    disabled={!isEditing}
                                    className={`w-full p-3 rounded-xl outline-none transition-all ${isEditing ? 'bg-white border border-gray-300 focus:ring-2 focus:ring-[#FF7A00]/50' : 'bg-gray-50 border border-gray-200 cursor-not-allowed opacity-75'}`}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="flex items-center space-x-2 text-sm font-medium text-muted-foreground">
                                    <Weight size={16} /> <span>Weight (kg)</span>
                                </label>
                                <input
                                    type="number"
                                    value={formData.weight}
                                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                                    disabled={!isEditing}
                                    className={`w-full p-3 rounded-xl outline-none transition-all ${isEditing ? 'bg-white border border-gray-300 focus:ring-2 focus:ring-[#FF7A00]/50' : 'bg-gray-50 border border-gray-200 cursor-not-allowed opacity-75'}`}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="flex items-center space-x-2 text-sm font-medium text-muted-foreground">
                                    <Ruler size={16} /> <span>Height (cm)</span>
                                </label>
                                <input
                                    type="number"
                                    value={formData.height}
                                    onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                                    disabled={!isEditing}
                                    className={`w-full p-3 rounded-xl outline-none transition-all ${isEditing ? 'bg-white border border-gray-300 focus:ring-2 focus:ring-[#FF7A00]/50' : 'bg-gray-50 border border-gray-200 cursor-not-allowed opacity-75'}`}
                                />
                            </div>
                        </div>

                        <div className="pt-4">
                            {!isEditing ? (
                                <button
                                    type="button"
                                    onClick={(e) => { e.preventDefault(); setIsEditing(true); }}
                                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FF2A5F] to-[#FF7A00] text-white font-bold transition-all flex items-center justify-center space-x-2 shadow-md shadow-[#FF7A00]/20 hover:brightness-110"
                                >
                                    <Edit size={20} />
                                    <span>Edit Profile</span>
                                </button>
                            ) : (
                                <div className="flex space-x-4">
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#FF2A5F] to-[#FF7A00] text-white font-bold transition-all flex items-center justify-center space-x-2 shadow-md shadow-[#FF7A00]/20 hover:brightness-110"
                                    >
                                        <Save size={20} />
                                        <span>{loading ? 'Saving...' : 'Save Changes'}</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsEditing(false);
                                            if (user) {
                                                setFormData({
                                                    username: user.username || '',
                                                    email: user.email || '',
                                                    age: user.age || '',
                                                    weight: user.weight || '',
                                                    height: user.height || '',
                                                    location: user.location || '',
                                                    gender: user.gender || ''
                                                });
                                            }
                                        }}
                                        disabled={loading}
                                        className="flex-1 py-3 rounded-xl bg-secondary border border-input hover:bg-secondary/90 text-foreground font-bold transition-all flex items-center justify-center space-x-2"
                                    >
                                        <span>Cancel</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default Profile;
