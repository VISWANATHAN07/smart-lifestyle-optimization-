import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0B0B0E] p-4">

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md p-10 rounded-3xl bg-[#16161A] text-white shadow-2xl relative z-10"
            >
                <div className="text-center mb-8 flex flex-col items-center">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="relative w-8 h-8 flex items-center justify-center">
                            <div className="absolute top-0 right-0 w-4 h-4 bg-[#FF7A00] rounded-tr-lg rounded-bl-sm"></div>
                            <div className="absolute bottom-0 left-0 w-4 h-4 bg-white rounded-bl-lg rounded-tr-sm"></div>
                            <div className="absolute top-0 left-0 w-3 h-3 bg-white rounded-tl-lg"></div>
                        </div>
                        <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-[#FF7A00] to-[#FF2A5F] bg-clip-text text-transparent">
                            Lifestyle
                        </h1>
                    </div>
                    <p className="text-gray-400 text-sm">Sign in to your account</p>
                </div>

                <div className="flex gap-2 mb-6 p-1 bg-[#1E1B2E] rounded-xl">
                    <button className="flex-1 py-3 text-sm font-bold rounded-lg bg-[#FF6B00] text-white shadow-md">Login</button>
                    <Link to="/register" className="flex-1 py-3 text-sm font-bold rounded-lg text-gray-400 hover:text-white transition-colors text-center bg-transparent">Sign Up</Link>
                </div>

                {error && <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-lg text-sm text-center">{error}</div>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold mb-2 ml-1 text-gray-400 uppercase tracking-widest">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full p-4 rounded-xl bg-transparent text-white border border-white/20 focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00] outline-none transition-all placeholder:text-gray-500"
                            placeholder="Enter your email"
                            required
                            autoComplete="email"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold mb-2 ml-1 text-gray-400 uppercase tracking-widest">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full p-4 rounded-xl bg-transparent text-white border border-white/20 focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00] outline-none transition-all placeholder:text-gray-500"
                            placeholder="Enter your password"
                            required
                            autoComplete="current-password"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full mt-2 py-4 rounded-xl bg-gradient-to-r from-[#FF2A5F] to-[#FF7A00] text-white font-bold hover:brightness-110 active:scale-[0.98] transition-all duration-300 shadow-lg shadow-[#FF7A00]/20"
                    >
                        Login
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

export default Login;
