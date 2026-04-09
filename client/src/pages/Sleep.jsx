import { useState, useEffect } from 'react';
import api from '../utils/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Moon, Clock, Star, Trash2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar, Legend } from 'recharts';

const Sleep = () => {
    const [sleepData, setSleepData] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        date: new Date().toISOString().split('T')[0],
        duration: '',
        quality: 'Good',
    });

    useEffect(() => {
        fetchSleepData();
    }, []);

    const fetchSleepData = async () => {
        try {
            const res = await api.get('/sleep');
            setSleepData(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/sleep', formData);
            setShowForm(false);
            fetchSleepData();
            setFormData({ date: new Date().toISOString().split('T')[0], duration: '', quality: 'Good' });
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this sleep record?')) {
            try {
                await api.delete(`/sleep/${id}`);
                fetchSleepData();
            } catch (err) {
                console.error(err);
            }
        }
    };

    // Chart Data Preparation
    const weeklyData = sleepData.slice(0, 7).reverse().map(d => ({
        name: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        duration: d.duration,
        score: d.score
    }));

    const latestSleep = sleepData[0] || { score: 0, duration: 0 };
    const scoreData = [
        { name: 'Score', value: latestSleep.score, fill: '#8b5cf6' },
        { name: 'Max', value: 100, fill: 'transparent' }
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-1">
                        Sleep Tracker
                    </h1>
                    <p className="text-muted-foreground">Monitor your rest and recovery</p>
                </div>
                <button
                    onClick={() => setShowForm(true)}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-[#FF2A5F] to-[#FF7A00] text-white rounded-lg hover:brightness-110 transition-all shadow-md shadow-[#FF7A00]/20"
                >
                    <Plus size={20} />
                    <span>Log Sleep</span>
                </button>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Sleep Score */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 rounded-2xl relative overflow-hidden">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <Star className="text-yellow-400" /> Sleep Score
                    </h2>
                    <div className="h-[200px] flex items-center justify-center relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadialBarChart innerRadius="80%" outerRadius="100%" barSize={20} data={scoreData} startAngle={180} endAngle={0}>
                                <RadialBar background clockWise dataKey="value" cornerRadius={10} />
                                <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="fill-black text-4xl font-bold">
                                    {latestSleep.score}
                                </text>
                                <text x="50%" y="65%" textAnchor="middle" className="fill-gray-600 text-sm">
                                    / 100
                                </text>
                            </RadialBarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Weekly Duration */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6 rounded-2xl">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <Clock className="text-blue-400" /> Weekly Duration
                    </h2>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={weeklyData}>
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af' }} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px' }}
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                />
                                <Bar dataKey="duration" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            </div>

            {/* Add Sleep Form Modal */}
            <AnimatePresence>
                {showForm && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-[#0B0B0E]/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="glass w-full max-w-md p-6 rounded-2xl border border-white/10 shadow-2xl"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold">Log Sleep</h2>
                                <button onClick={() => setShowForm(false)} className="p-2 hover:bg-secondary rounded-full">
                                    <X size={20} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Date</label>
                                    <input
                                        type="date"
                                        value={formData.date}
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        className="w-full p-2 rounded-lg bg-secondary border border-input"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Duration (Hours)</label>
                                    <input
                                        type="number"
                                        step="0.1"
                                        value={formData.duration}
                                        onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                                        className="w-full p-2 rounded-lg bg-secondary border border-input"
                                        placeholder="7.5"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Quality</label>
                                    <select
                                        value={formData.quality}
                                        onChange={(e) => setFormData({ ...formData, quality: e.target.value })}
                                        className="w-full p-2 rounded-lg bg-secondary border border-input"
                                    >
                                        <option>Excellent</option>
                                        <option>Good</option>
                                        <option>Fair</option>
                                        <option>Poor</option>
                                    </select>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-3 rounded-lg bg-gradient-to-r from-[#FF2A5F] to-[#FF7A00] text-white font-bold hover:brightness-110 transition-all shadow-md shadow-[#FF7A00]/20"
                                >
                                    Save Sleep Record
                                </button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* History List */}
            <div className="space-y-4">
                <h3 className="text-xl font-bold px-1">Recent History</h3>
                {sleepData.map((sleep) => (
                    <motion.div
                        key={sleep._id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-card p-4 rounded-xl flex items-center justify-between"
                    >
                        <div className="flex items-center space-x-4">
                            <div className="p-3 bg-violet-500/10 text-violet-500 rounded-lg">
                                <Moon size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">{sleep.duration} Hours</h3>
                                <p className="text-sm text-muted-foreground">{new Date(sleep.date).toLocaleDateString()}</p>
                            </div>
                        </div>

                        <div className="flex items-center space-x-6">
                            <div className="text-right">
                                <p className="font-bold text-lg">{sleep.score}</p>
                                <p className="text-xs text-muted-foreground">{sleep.quality}</p>
                            </div>
                            <button
                                onClick={() => handleDelete(sleep._id)}
                                className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Sleep;
