import { useState, useEffect } from 'react';
import api from '../utils/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Utensils, Flame, Trash2 } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

const Nutrition = () => {
    const [nutritionData, setNutritionData] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        date: new Date().toISOString().split('T')[0],
        mealType: 'Breakfast',
        foodItem: '',
        calories: '',
        protein: '',
        carbs: '',
        fats: '',
    });

    useEffect(() => {
        fetchNutritionData();
    }, []);

    const fetchNutritionData = async () => {
        try {
            const res = await api.get('/nutrition');
            setNutritionData(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/nutrition', formData);
            setShowForm(false);
            fetchNutritionData();
            setFormData({
                date: new Date().toISOString().split('T')[0],
                mealType: 'Breakfast',
                foodItem: '',
                calories: '',
                protein: '',
                carbs: '',
                fats: ''
            });
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this meal?')) {
            try {
                await api.delete(`/nutrition/${id}`);
                fetchNutritionData();
            } catch (err) {
                console.error(err);
            }
        }
    };

    // Calculate Macros
    const totalMacros = nutritionData.reduce((acc, curr) => ({
        protein: acc.protein + (curr.protein || 0),
        carbs: acc.carbs + (curr.carbs || 0),
        fats: acc.fats + (curr.fats || 0),
    }), { protein: 0, carbs: 0, fats: 0 });

    const macroData = [
        { name: 'Protein', value: totalMacros.protein, color: '#3b82f6' },
        { name: 'Carbs', value: totalMacros.carbs, color: '#22c55e' },
        { name: 'Fats', value: totalMacros.fats, color: '#eab308' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-1">
                        Nutrition
                    </h1>
                    <p className="text-muted-foreground">Fuel your body efficiently</p>
                </div>
                <button
                    onClick={() => setShowForm(true)}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-[#FF2A5F] to-[#FF7A00] text-white rounded-lg hover:brightness-110 transition-all shadow-md shadow-[#FF7A00]/20"
                >
                    <Plus size={20} />
                    <span>Log Meal</span>
                </button>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Macro Distribution */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 rounded-2xl relative">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <Utensils className="text-orange-400" /> Macro Distribution
                    </h2>
                    <div className="h-[200px] flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={macroData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {macroData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex justify-center gap-4 text-sm mt-2">
                        {macroData.map(d => (
                            <div key={d.name} className="flex items-center gap-1">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }}></div>
                                <span>{d.name}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Calorie Stats */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6 rounded-2xl flex flex-col justify-center items-center text-center">
                    <Flame size={48} className="text-rose-500 mb-4" />
                    <h2 className="text-4xl font-bold mb-2">
                        {nutritionData.reduce((acc, curr) => acc + (curr.calories || 0), 0)}
                    </h2>
                    <p className="text-muted-foreground">Total Calories Consumed</p>
                </motion.div>
            </div>

            {/* Add Nutrition Form Modal */}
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
                                <h2 className="text-2xl font-bold">Log Meal</h2>
                                <button onClick={() => setShowForm(false)} className="p-2 hover:bg-secondary rounded-full">
                                    <X size={20} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Meal Type</label>
                                        <select
                                            value={formData.mealType}
                                            onChange={(e) => setFormData({ ...formData, mealType: e.target.value })}
                                            className="w-full p-2 rounded-lg bg-secondary border border-input"
                                        >
                                            <option>Breakfast</option>
                                            <option>Lunch</option>
                                            <option>Dinner</option>
                                            <option>Snack</option>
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

                                <div>
                                    <label className="block text-sm font-medium mb-1">Food Item</label>
                                    <input
                                        type="text"
                                        value={formData.foodItem}
                                        onChange={(e) => setFormData({ ...formData, foodItem: e.target.value })}
                                        className="w-full p-2 rounded-lg bg-secondary border border-input"
                                        placeholder="Grilled Chicken Salad"
                                        required
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Calories</label>
                                        <input
                                            type="number"
                                            value={formData.calories}
                                            onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
                                            className="w-full p-2 rounded-lg bg-secondary border border-input"
                                            placeholder="450"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Protein (g)</label>
                                        <input
                                            type="number"
                                            value={formData.protein}
                                            onChange={(e) => setFormData({ ...formData, protein: e.target.value })}
                                            className="w-full p-2 rounded-lg bg-secondary border border-input"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Carbs (g)</label>
                                        <input
                                            type="number"
                                            value={formData.carbs}
                                            onChange={(e) => setFormData({ ...formData, carbs: e.target.value })}
                                            className="w-full p-2 rounded-lg bg-secondary border border-input"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Fats (g)</label>
                                        <input
                                            type="number"
                                            value={formData.fats}
                                            onChange={(e) => setFormData({ ...formData, fats: e.target.value })}
                                            className="w-full p-2 rounded-lg bg-secondary border border-input"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-3 rounded-lg bg-gradient-to-r from-[#FF2A5F] to-[#FF7A00] text-white font-bold hover:brightness-110 transition-all shadow-md shadow-[#FF7A00]/20"
                                >
                                    Save Meal
                                </button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* History List */}
            <div className="space-y-4">
                <h3 className="text-xl font-bold px-1">Meal History</h3>
                {nutritionData.map((item) => (
                    <motion.div
                        key={item._id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-card p-4 rounded-xl flex items-center justify-between"
                    >
                        <div className="flex items-center space-x-4">
                            <div className="p-3 bg-orange-500/10 text-orange-500 rounded-lg">
                                <Utensils size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">{item.foodItem}</h3>
                                <p className="text-sm text-muted-foreground">{item.mealType} • {new Date(item.date).toLocaleDateString()}</p>
                            </div>
                        </div>

                        <div className="flex items-center space-x-6">
                            <div className="text-right flex items-center gap-2">
                                <Flame size={16} className="text-rose-500" />
                                <span className="font-bold">{item.calories} kcal</span>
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

export default Nutrition;
