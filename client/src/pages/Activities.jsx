import { useState, useEffect } from 'react';
import api from '../utils/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Activity as ActivityIcon, Clock, Flame, Trash2, Edit2 } from 'lucide-react';

const Activities = () => {
    const [activities, setActivities] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);
    const [formData, setFormData] = useState({
        type: 'Workout',
        duration: '',
        calories: '',
        steps: '',
        date: new Date().toISOString().split('T')[0],
        notes: '',
    });

    useEffect(() => {
        fetchActivities();
    }, []);

    const fetchActivities = async () => {
        try {
            const res = await api.get('/activities');
            setActivities(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editId) {
                await api.put(`/activities/${editId}`, formData);
            } else {
                await api.post('/activities', formData);
            }
            setShowForm(false);
            setEditId(null);
            fetchActivities();
            setFormData({ type: 'Workout', duration: '', calories: '', steps: '', date: new Date().toISOString().split('T')[0], notes: '' });
        } catch (err) {
            console.error(err);
        }
    };

    const handleEdit = (activity) => {
        setFormData({
            type: activity.type,
            duration: activity.duration,
            calories: activity.calories || '',
            steps: activity.steps || '',
            date: activity.date.split('T')[0],
            notes: activity.notes || '',
        });
        setEditId(activity._id);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this activity?')) {
            try {
                await api.delete(`/activities/${id}`);
                fetchActivities();
            } catch (err) {
                console.error(err);
            }
        }
    };

    const openNewForm = () => {
        setFormData({ type: 'Workout', duration: '', calories: '', steps: '', date: new Date().toISOString().split('T')[0], notes: '' });
        setEditId(null);
        setShowForm(true);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-1">
                        Activities
                    </h1>
                    <p className="text-muted-foreground">Track your daily movements</p>
                </div>
                <button
                    onClick={openNewForm}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-[#FF2A5F] to-[#FF7A00] text-white rounded-lg hover:brightness-110 transition-all shadow-md shadow-[#FF7A00]/20"
                >
                    <Plus size={20} />
                    <span>Log Activity</span>
                </button>
            </div>

            {/* Add/Edit Activity Form Modal */}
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
                                <h2 className="text-2xl font-bold">{editId ? 'Edit Activity' : 'Log New Activity'}</h2>
                                <button onClick={() => setShowForm(false)} className="p-2 hover:bg-secondary rounded-full">
                                    <X size={20} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Type</label>
                                        <select
                                            value={formData.type}
                                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                            className="w-full p-2 rounded-lg bg-secondary border border-input"
                                        >
                                            <option>Workout</option>
                                            <option>Running</option>
                                            <option>Cycling</option>
                                            <option>Yoga</option>
                                            <option>Meditation</option>
                                            <option>Sleep</option>
                                        </select>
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

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Duration (min)</label>
                                        <input
                                            type="number"
                                            value={formData.duration}
                                            onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                                            className="w-full p-2 rounded-lg bg-secondary border border-input"
                                            placeholder="30"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Calories</label>
                                        <input
                                            type="number"
                                            value={formData.calories}
                                            onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
                                            className="w-full p-2 rounded-lg bg-secondary border border-input"
                                            placeholder="150"
                                        />
                                    </div>
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium mb-1">Steps (Optional)</label>
                                    <input
                                        type="number"
                                        value={formData.steps}
                                        onChange={(e) => setFormData({ ...formData, steps: e.target.value })}
                                        className="w-full p-2 rounded-lg bg-secondary border border-input"
                                        placeholder="e.g. 5000"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">Notes</label>
                                    <textarea
                                        value={formData.notes}
                                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                        className="w-full p-2 rounded-lg bg-secondary border border-input h-24"
                                        placeholder="How did it feel?"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-3 rounded-lg bg-gradient-to-r from-[#FF2A5F] to-[#FF7A00] text-white font-bold hover:brightness-110 transition-all shadow-md shadow-[#FF7A00]/20"
                                >
                                    {editId ? 'Update Activity' : 'Save Activity'}
                                </button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Activity List */}
            <div className="grid grid-cols-1 gap-4">
                {activities.map((activity) => (
                    <motion.div
                        key={activity._id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card p-4 rounded-xl flex items-center justify-between hover:shadow-md transition-all group"
                    >
                        <div className="flex items-center space-x-4">
                            <div className="p-3 bg-blue-500/10 text-blue-500 rounded-lg">
                                <ActivityIcon size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">{activity.type}</h3>
                                <p className="text-sm text-muted-foreground">{new Date(activity.date).toLocaleDateString()}</p>
                                {activity.notes && <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{activity.notes}</p>}
                            </div>
                        </div>

                        <div className="flex items-center space-x-6 text-sm">
                            <div className="flex items-center space-x-2">
                                <Clock size={16} className="text-muted-foreground" />
                                <span className="hidden sm:inline">{activity.duration} min</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Flame size={16} className="text-orange-500" />
                                <span className="hidden sm:inline">{activity.calories || 0} kcal</span>
                            </div>
                            {activity.steps && (
                                <div className="flex items-center space-x-1 text-teal-400">
                                    <span className="hidden sm:inline font-semibold">{activity.steps} steps</span>
                                </div>
                            )}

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
                        No activities recorded. Start exploring!
                    </div>
                )}
            </div>
        </div>
    );
};

export default Activities;
