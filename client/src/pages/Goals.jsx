import { useState, useEffect } from 'react';
import api from '../utils/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Target, CheckCircle } from 'lucide-react';

const Goals = () => {
    const [goals, setGoals] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        targetValue: '',
        currentValue: '0',
        type: 'Custom',
        deadline: '',
    });

    useEffect(() => {
        fetchGoals();
    }, []);

    const fetchGoals = async () => {
        try {
            const res = await api.get('/goals');
            setGoals(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/goals', formData);
            setShowForm(false);
            fetchGoals();
            setFormData({ title: '', targetValue: '', currentValue: '0', type: 'Custom', deadline: '' });
        } catch (err) {
            console.error(err);
        }
    };

    const updateProgress = async (id, current, target) => {
        // Simple mock update for UI
        const newValue = Math.min(target, current + 1);
        try {
            await api.patch(`/goals/${id}`, { currentValue: newValue, isCompleted: newValue >= target });
            fetchGoals();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        Goals
                    </h1>
                    <p className="text-muted-foreground">Set targets and crush them</p>
                </div>
                <button
                    onClick={() => setShowForm(true)}
                    className="flex items-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
                >
                    <Plus size={20} />
                    <span>New Goal</span>
                </button>
            </div>

            {/* Add Goal Form Modal */}
            <AnimatePresence>
                {showForm && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="glass w-full max-w-lg p-6 rounded-2xl border border-white/10 shadow-2xl"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold">Set New Goal</h2>
                                <button onClick={() => setShowForm(false)} className="p-2 hover:bg-secondary rounded-full">
                                    <X size={20} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Goal Title</label>
                                    <input
                                        type="text"
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                        className="w-full p-2 rounded-lg bg-secondary border border-input"
                                        placeholder="e.g., Run 50km this month"
                                        required
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Target Value</label>
                                        <input
                                            type="number"
                                            value={formData.targetValue}
                                            onChange={(e) => setFormData({ ...formData, targetValue: e.target.value })}
                                            className="w-full p-2 rounded-lg bg-secondary border border-input"
                                            placeholder="50"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Start Value</label>
                                        <input
                                            type="number"
                                            value={formData.currentValue}
                                            onChange={(e) => setFormData({ ...formData, currentValue: e.target.value })}
                                            className="w-full p-2 rounded-lg bg-secondary border border-input"
                                            placeholder="0"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">Deadline</label>
                                    <input
                                        type="date"
                                        value={formData.deadline}
                                        onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                                        className="w-full p-2 rounded-lg bg-secondary border border-input"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-bold hover:opacity-90"
                                >
                                    Create Goal
                                </button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Goals Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {goals.map((goal) => {
                    const progress = Math.min(100, Math.round((goal.currentValue / goal.targetValue) * 100));
                    return (
                        <motion.div
                            key={goal._id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="glass p-6 rounded-2xl relative overflow-hidden group"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-50 group-hover:opacity-100 transition-opacity">
                                {goal.isCompleted ? <CheckCircle className="text-green-500" /> : <Target />}
                            </div>

                            <h3 className="text-xl font-bold mb-1">{goal.title}</h3>
                            <p className="text-sm text-muted-foreground mb-4">
                                Deadline: {goal.deadline ? new Date(goal.deadline).toLocaleDateString() : 'No Deadline'}
                            </p>

                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span>Progress</span>
                                    <span className="font-bold">{progress}%</span>
                                </div>
                                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${progress}%` }}
                                        className={`h-full rounded-full ${goal.isCompleted ? 'bg-green-500' : 'bg-primary'}`}
                                    />
                                </div>
                                <div className="flex justify-between text-xs text-muted-foreground">
                                    <span>{goal.currentValue}</span>
                                    <span>{goal.targetValue}</span>
                                </div>
                            </div>

                            <div className="mt-4 flex justify-end">
                                <button
                                    onClick={() => updateProgress(goal._id, goal.currentValue, goal.targetValue)}
                                    className="text-sm px-3 py-1 bg-secondary hover:bg-secondary/80 rounded-lg transition-colors"
                                    disabled={goal.isCompleted}
                                >
                                    + Update Progress
                                </button>
                            </div>
                        </motion.div>
                    );
                })}
                {goals.length === 0 && (
                    <div className="col-span-1 md:col-span-2 text-center py-10 text-muted-foreground">
                        No goals set yet. Aim high!
                    </div>
                )}
            </div>
        </div>
    );
};

export default Goals;
