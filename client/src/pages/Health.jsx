import { useState, useEffect } from 'react';
import api from '../utils/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Heart, Activity, Trash2, Scale } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const Health = () => {
    const [healthData, setHealthData] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        date: new Date().toISOString().split('T')[0],
        weight: '',
        heartRate: '',
        bloodPressure: '',
        mood: 'Good',
    });

    useEffect(() => {
        fetchHealthData();
    }, []);

    const fetchHealthData = async () => {
        try {
            const res = await api.get('/health');
            setHealthData(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/health', formData);
            setShowForm(false);
            fetchHealthData();
            setFormData({
                date: new Date().toISOString().split('T')[0],
                weight: '',
                heartRate: '',
                bloodPressure: '',
                mood: 'Good'
            });
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this health record?')) {
            try {
                await api.delete(`/health/${id}`);
                fetchHealthData();
            } catch (err) {
                console.error(err);
            }
        }
    };

    // Chart Data
    const formattedData = healthData.slice(0, 7).reverse().map(d => ({
        name: new Date(d.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        weight: d.weight,
        heartRate: d.heartRate,
    }));

    const CustomWeightTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-[#1f2937] px-3 py-2 rounded-lg shadow-lg border-none">
                    <p className="text-gray-300 text-xs mb-1">{label}</p>
                    <p className="text-white text-sm font-bold">weight: {payload[0].value} kg</p>
                </div>
            );
        }
        return null;
    };

    const CustomHrTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-[#1f2937] px-3 py-2 rounded-lg shadow-lg border-none">
                    <p className="text-gray-300 text-xs mb-1">{label}</p>
                    <p className="text-[#ef4444] text-sm font-bold">heartRate : {payload[0].value}</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-1">
                        Health Vitals
                    </h1>
                    <p className="text-muted-foreground">Track your comprehensive health metrics</p>
                </div>
                <button
                    onClick={() => setShowForm(true)}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-[#FF2A5F] to-[#FF7A00] text-white rounded-lg hover:brightness-110 transition-all shadow-md shadow-[#FF7A00]/20"
                >
                    <Plus size={20} />
                    <span>Log Vitals</span>
                </button>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Weight Trend */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 rounded-2xl relative">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <Scale className="text-blue-400" /> Weight Trend
                    </h2>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={formattedData}>
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af' }} />
                                <Tooltip
                                    content={<CustomWeightTooltip />}
                                    cursor={{ stroke: 'rgba(255,255,255,0.1)' }}
                                />
                                <Line type="monotone" dataKey="weight" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', r: 4 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Heart Rate History */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6 rounded-2xl">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <Heart className="text-red-500" /> Heart Rate Avg
                    </h2>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={formattedData}>
                                <defs>
                                    <linearGradient id="colorHr" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af' }} />
                                <Tooltip
                                    content={<CustomHrTooltip />}
                                    cursor={{ stroke: 'rgba(255,255,255,0.1)' }}
                                />
                                <Area type="monotone" dataKey="heartRate" stroke="#ef4444" fillOpacity={1} fill="url(#colorHr)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            </div>

            {/* Add Health Form Modal */}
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
                            className="glass w-full max-w-lg p-6 rounded-2xl border border-white/10 shadow-2xl"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold">Log Vitals</h2>
                                <button onClick={() => setShowForm(false)} className="p-2 hover:bg-secondary rounded-full">
                                    <X size={20} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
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
                                        <label className="block text-sm font-medium mb-1">Weight (kg)</label>
                                        <input
                                            type="number"
                                            step="0.1"
                                            value={formData.weight}
                                            onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                                            className="w-full p-2 rounded-lg bg-secondary border border-input"
                                            placeholder="70.5"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Heart Rate (bpm)</label>
                                        <input
                                            type="number"
                                            value={formData.heartRate}
                                            onChange={(e) => setFormData({ ...formData, heartRate: e.target.value })}
                                            className="w-full p-2 rounded-lg bg-secondary border border-input"
                                            placeholder="72"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Blood Pressure</label>
                                        <input
                                            type="text"
                                            value={formData.bloodPressure}
                                            onChange={(e) => setFormData({ ...formData, bloodPressure: e.target.value })}
                                            className="w-full p-2 rounded-lg bg-secondary border border-input"
                                            placeholder="120/80"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">Mood</label>
                                    <select
                                        value={formData.mood}
                                        onChange={(e) => setFormData({ ...formData, mood: e.target.value })}
                                        className="w-full p-2 rounded-lg bg-secondary border border-input"
                                    >
                                        <option>Great</option>
                                        <option>Good</option>
                                        <option>Okay</option>
                                        <option>Bad</option>
                                        <option>Awful</option>
                                    </select>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-3 rounded-lg bg-gradient-to-r from-[#FF2A5F] to-[#FF7A00] text-white font-bold hover:brightness-110 transition-all shadow-md shadow-[#FF7A00]/20"
                                >
                                    Save Vitals
                                </button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* History List */}
            <div className="space-y-4">
                <h3 className="text-xl font-bold px-1">Health History</h3>
                {healthData.map((item) => (
                    <motion.div
                        key={item._id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-card p-4 rounded-xl flex items-center justify-between"
                    >
                        <div className="flex items-center space-x-4">
                            <div className="p-3 bg-red-500/10 text-red-500 rounded-lg">
                                <Activity size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">{item.weight} kg</h3>
                                <p className="text-sm text-muted-foreground">{new Date(item.date).toLocaleDateString()}</p>
                            </div>
                        </div>

                        <div className="flex items-center space-x-6">
                            <div className="text-right">
                                <p className="font-bold">{item.heartRate} bpm</p>
                                <p className="text-xs text-muted-foreground">{item.bloodPressure}</p>
                            </div>
                            <button
                                onClick={() => handleDelete(item._id)}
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

export default Health;
