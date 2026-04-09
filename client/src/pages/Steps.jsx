import { useState, useEffect } from 'react';
import api from '../utils/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Footprints, Clock, Trash2, Edit2 } from 'lucide-react';

const Steps = () => {
    const [activities, setActivities] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);
    const [formData, setFormData] = useState({
        type: 'Walking',
        duration: '',
        steps: '',
        date: new Date().toISOString().split('T')[0],
        notes: '',
    });

    useEffect(() => {
        fetchSteps();
    }, []);

    const fetchSteps = async () => {
        try {
            const res = await api.get('/activities');
            // Filter only Walking/Steps activities or those with steps
            const stepActivities = res.data.filter(a => a.type === 'Walking' || a.type === 'Steps' || a.steps > 0);
            setActivities(stepActivities);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const submitData = { ...formData, type: 'Walking' }; // Standardize as Walking
            if (editId) {
                await api.put(`/activities/${editId}`, submitData);
            } else {
                await api.post('/activities', submitData);
            }
            setShowForm(false);
            setEditId(null);
            fetchSteps();
            setFormData({ type: 'Walking', duration: '', steps: '', date: new Date().toISOString().split('T')[0], notes: '' });
        } catch (err) {
            console.error(err);
        }
    };

    const handleEdit = (activity) => {
        setFormData({
            type: activity.type,
            duration: activity.duration,
            steps: activity.steps || '',
            date: activity.date.split('T')[0],
            notes: activity.notes || '',
        });
        setEditId(activity._id);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this step log?')) {
            try {
                await api.delete(`/activities/${id}`);
                fetchSteps();
            } catch (err) {
                console.error(err);
            }
        }
    };

    const openNewForm = () => {
        setFormData({ type: 'Walking', duration: '', steps: '', date: new Date().toISOString().split('T')[0], notes: '' });
        setEditId(null);
        setShowForm(true);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-1">
                        Steps
                    </h1>
                    <p className="text-muted-foreground">Track your daily steps and walking activity</p>
                </div>
                <button
                    onClick={openNewForm}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-[#FF2A5F] to-[#FF7A00] text-white rounded-lg hover:brightness-110 transition-all shadow-md shadow-[#FF7A00]/20"
                >
                    <Plus size={20} />
                    <span>Log Steps</span>
                </button>
            </div>

            {/* Add/Edit Steps Form Modal */}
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
                                <h2 className="text-2xl font-bold">{editId ? 'Edit Steps Log' : 'Log New Steps'}</h2>
                                <button onClick={() => setShowForm(false)} className="p-2 hover:bg-secondary rounded-full">
                                    <X size={20} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Step Count</label>
                                        <input
                                            type="number"
                                            value={formData.steps}
                                            onChange={(e) => setFormData({ ...formData, steps: e.target.value })}
                                            className="w-full p-2 rounded-lg bg-secondary border border-input"
                                            placeholder="e.g. 10000"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Date</label>
                                        <input
                                            type="date"
                                            value={formData.date}
                                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                            className="w-full p-2 rounded-lg bg-secondary border border-input"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">Duration of walk (min)</label>
                                    <input
                                        type="number"
                                        value={formData.duration}
                                        onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                                        className="w-full p-2 rounded-lg bg-secondary border border-input"
                                        placeholder="30"
                                        required
                                    />
                                    <p className="text-xs text-muted-foreground mt-1">Duration is required to calculate active minutes.</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">Notes</label>
                                    <textarea
                                        value={formData.notes}
                                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                        className="w-full p-2 rounded-lg bg-secondary border border-input h-24"
                                        placeholder="Where did you walk?"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-3 rounded-lg bg-gradient-to-r from-[#FF2A5F] to-[#FF7A00] text-white font-bold hover:brightness-110 transition-all shadow-md shadow-[#FF7A00]/20"
                                >
                                    {editId ? 'Update Log' : 'Save Log'}
                                </button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Steps List */}
            <div className="grid grid-cols-1 gap-4">
                {activities.map((activity) => (
                    <motion.div
                        key={activity._id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card p-4 rounded-xl flex items-center justify-between hover:shadow-md transition-all group"
                    >
                        <div className="flex items-center space-x-4">
                            <div className="p-3 bg-teal-500/10 text-teal-400 rounded-lg">
                                <Footprints size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">{activity.steps} steps</h3>
                                <p className="text-sm text-muted-foreground">{new Date(activity.date).toLocaleDateString()}</p>
                                {activity.notes && <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{activity.notes}</p>}
                            </div>
                        </div>

                        <div className="flex items-center space-x-6 text-sm">
                            <div className="flex items-center space-x-2">
                                <Clock size={16} className="text-muted-foreground" />
                                <span className="hidden sm:inline">{activity.duration} min</span>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    onClick={() => handleEdit(activity)}
                                    className="p-2 text-blue-400 hover:bg-blue-400/10 rounded-lg transition-colors"
                                    title="Edit"
                                >
                                    <Edit2 size={18} />
                                </button>
                                <button
                                    onClick={() => handleDelete(activity._id)}
                                    className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                                    title="Delete"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
                {activities.length === 0 && (
                    <div className="text-center py-10 text-muted-foreground">
                        No steps recorded yet. Start walking!
                    </div>
                )}
            </div>
        </div>
    );
};

export default Steps;
