import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { BarChart, Bar, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Search, Bell, ChevronDown, MoreVertical, Heart, Activity as ActivityIcon, Moon, Zap, User } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
    const { user } = useAuth();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [sleepFilter, setSleepFilter] = useState('Weekly');
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

    useEffect(() => {
        // Simulating data fetch for the new UI or using existing api if available
        const fetchDashboardData = async () => {
            try {
                const res = await api.get('/dashboard');
                setData(res.data);
            } catch (err) {
                console.error("Failed to fetch dashboard data", err);
                // Fallback realistic placeholder data representing the design
                setData({
                    activityRate: { progress: 0, steps: 0, calories: 0 },
                    activityData: [],
                    sleep: { score: 0, duration: '0h 0m' },
                    sleepData: [],
                    heartRate: { current: 0, average: 0 },
                    heartRateData: [],
                    nutrition: { calories: 0 },
                    wellnessIndex: 0,
                    radarData: []
                });
            } finally {
                setLoading(false);
            }
        };
        fetchDashboardData();
    }, []);

    if (loading) return <div className="text-center p-10 text-gray-500">Loading dashboard...</div>;

    // Filter sleep data
    const getFilteredSleepData = () => {
        if (!data?.sleepData || data.sleepData.length === 0) return [];
        if (sleepFilter === 'Daily') return data.sleepData.slice(0, 1);
        if (sleepFilter === 'Weekly') return data.sleepData.slice(0, 7);
        return data.sleepData; // Monthly or all available
    };

    const sleepChartData = getFilteredSleepData();

    const CustomHrTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-[#1f2937] px-3 py-2 rounded-lg shadow-lg border-none">
                    <p className="text-gray-300 text-xs mb-1">{payload[0].payload.name}</p>
                    <p className="text-white text-sm font-bold">heart rate: {payload[0].value}</p>
                </div>
            );
        }
        return null;
    };

    const CustomActivityTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white px-3 py-2 rounded-lg shadow-lg border border-gray-100">
                    <p className="text-gray-500 text-xs mb-1">{payload[0].payload.name}</p>
                    <p className="text-[#b0a0fa] text-sm font-bold">{payload[0].value} mins</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="h-full flex flex-col pt-2 max-w-[1200px] mx-auto">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                            <User size={20} />
                        </div>
                        <div>
                            <p className="text-sm font-semibold flex items-center gap-1">
                                {user?.username || 'Lucas Bennett'} <ChevronDown size={14} className="text-gray-400" />
                            </p>
                            <p className="text-xs text-gray-500">{user?.email || 'bennet02@gmail.com'}</p>
                        </div>
                    </div>
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-1">Health Overview</h1>
                    <p className="text-sm text-gray-500">Take control of your health today!</p>
                </div>

                <div className="flex flex-col items-end gap-6">
                    <div className="flex items-center gap-4">
                        {/* Search Bar */}
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="pl-10 pr-4 py-2.5 rounded-full bg-white border border-gray-100 text-sm w-48 focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-sm text-gray-800"
                            />
                        </div>
                        {/* Notification Bell */}
                        <button className="relative p-2.5 bg-white rounded-full shadow-sm border border-gray-100 text-gray-600 hover:bg-gray-50">
                            <Bell size={20} />
                            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-primary rounded-full border-2 border-white"></span>
                        </button>
                    </div>
                    <div className="flex items-center gap-4 text-sm font-medium text-gray-500 relative">
                        {/* Hidden native date input triggered by its label */}
                        <label className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100 text-gray-800 hover:bg-gray-50 transition-colors cursor-pointer group relative overflow-hidden">
                            <span>Today</span>
                            <ChevronDown size={16} />
                            <input
                                type="date"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                className="absolute opacity-0 cursor-pointer w-full h-full inset-0"
                            />
                        </label>
                    </div>
                </div>
            </div>

            {/* Dashboard Grid */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 pb-6">

                {/* Left Column: Energy Used */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-4 bg-white rounded-[32px] p-6 shadow-sm border border-gray-100 flex flex-col relative overflow-hidden">
                    <div className="flex justify-between items-start mb-6 z-10">
                        <div className="flex items-center gap-2 font-semibold text-gray-800">
                            <Zap size={20} className="text-gray-400" /> Energy Used
                        </div>
                        <button className="text-gray-400 hover:text-gray-600"><MoreVertical size={20} /></button>
                    </div>

                    <div className="mb-8 z-10">
                        <div className="flex items-baseline gap-2">
                            <h2 className="text-4xl font-bold text-gray-900">{data?.activityRate?.calories || 0}</h2>
                            <span className="text-sm font-semibold bg-[#FF7A00]/20 text-[#FF7A00] px-2 py-0.5 rounded-full">kcal</span>
                        </div>
                        <p className="text-sm text-gray-500">Active calories today</p>
                    </div>

                    {/* Active Circular UI mimicking the design */}
                    <div className="relative h-[220px] flex items-center justify-center mb-10 z-10">
                        <div className="absolute left-4 top-4 w-36 h-36 rounded-full bg-vibrant flex flex-col items-center justify-center text-white shadow-lg z-10">
                            <span className="text-xl font-bold text-center px-2">{data?.activityRate?.steps || 0}</span>
                            <span className="text-xs opacity-80">steps</span>
                        </div>
                        <div className="absolute right-4 top-16 w-28 h-28 rounded-full bg-sidebar flex flex-col items-center justify-center text-white shadow-xl z-20">
                            <span className="text-xl font-bold">{data?.nutrition?.calories || 0}</span>
                            <span className="text-xs opacity-80">kcal eaten</span>
                        </div>
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full bg-[#FF7A00] flex flex-col items-center justify-center text-white shadow-lg z-30">
                            <span className="text-lg font-bold">{data?.activityRate?.progress || 0}%</span>
                            <span className="text-xs font-medium opacity-80">active</span>
                        </div>
                    </div>

                    {/* Progress Bars */}
                    <div className="space-y-5 mt-auto z-10">
                        <div className="flex items-center justify-between pb-1">
                            <span className="text-xl font-bold text-gray-900 w-12">{data?.activityRate?.progress || 0}<span className="text-sm font-normal text-gray-500">%</span></span>
                            <div className="flex-1 mx-4 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full bg-vibrant rounded-full" style={{ width: `${data?.activityRate?.progress || 0}%` }}></div>
                            </div>
                            <span className="text-sm text-gray-500 flex items-center gap-1.5 w-20 justify-end">Physical <span className="w-2 h-2 rounded-full bg-vibrant"></span></span>
                        </div>
                        <div className="flex items-center justify-between pb-1">
                            <span className="text-xl font-bold text-gray-900 w-12">{data?.sleep?.score || 0}<span className="text-sm font-normal text-gray-500">%</span></span>
                            <div className="flex-1 mx-4 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full bg-sidebar rounded-full" style={{ width: `${data?.sleep?.score || 0}%` }}></div>
                            </div>
                            <span className="text-sm text-gray-500 flex items-center gap-1.5 w-20 justify-end">Sleep <span className="w-2 h-2 rounded-full bg-sidebar"></span></span>
                        </div>
                        <div className="flex items-center justify-between pb-1">
                            <span className="text-xl font-bold text-gray-900 w-12">{Math.min(100, (data?.nutrition?.calories / 2000) * 100 || 0).toFixed(0)}<span className="text-sm font-normal text-gray-500">%</span></span>
                            <div className="flex-1 mx-4 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full bg-[#FF7A00] rounded-full" style={{ width: `${Math.min(100, (data?.nutrition?.calories / 2000) * 100 || 0)}%` }}></div>
                            </div>
                            <span className="text-sm text-gray-500 flex items-center gap-1.5 w-20 justify-end">Diet <span className="w-2 h-2 rounded-full bg-[#FF7A00]"></span></span>
                        </div>
                    </div>
                </motion.div>

                {/* Right Column Grid */}
                <div className="lg:col-span-8 flex flex-col gap-6">
                    {/* Top Row: Heart Rate, Activity, Wellness */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-auto">

                        {/* Smaller Left Column within Right Column */}
                        <div className="flex flex-col gap-6">
                            {/* Heart Rate AreaChart */}
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-[24px] p-5 shadow-sm border border-gray-100 flex flex-col justify-between flex-1 min-h-[160px]">
                                <div className="flex justify-between items-center mb-1">
                                    <div className="flex items-center gap-2 font-semibold text-gray-800">
                                        <Heart size={18} className="text-gray-400" /> Heart Rate
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs font-semibold text-gray-500">Avg</p>
                                        <p className="text-sm font-bold text-gray-800">{data?.heartRate?.average || 0} Bpm</p>
                                    </div>
                                </div>
                                <div className="flex items-end justify-between">
                                    <h3 className="text-3xl font-bold text-gray-900">{data?.heartRate?.current || 0} <span className="text-sm font-normal text-gray-500 ml-1">bpm (today)</span></h3>
                                </div>
                                <div className="h-[60px] w-full mt-2 -mb-2">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={data?.heartRateData?.length ? data.heartRateData : [
                                            { name: 'Mar 10', value: 65 }, { name: 'Mar 11', value: 72 }, 
                                            { name: 'Mar 12', value: 68 }, { name: 'Mar 13', value: 74 },
                                            { name: 'Mar 14', value: 75 }
                                        ]}>
                                            <defs>
                                                <linearGradient id="colorHeart" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#ff2a5f" stopOpacity={0.3} />
                                                    <stop offset="95%" stopColor="#ff2a5f" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <Tooltip content={<CustomHrTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)' }} />
                                            <Area type="monotone" dataKey="value" stroke="#ff2a5f" strokeWidth={2} fillOpacity={1} fill="url(#colorHeart)" />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </motion.div>

                            {/* Activity BarChart */}
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-white rounded-[24px] p-5 shadow-sm border border-gray-100 flex flex-col justify-between flex-1 min-h-[160px]">
                                <div className="flex justify-between items-center mb-1">
                                    <div className="flex items-center gap-2 font-semibold text-gray-800">
                                        <ActivityIcon size={18} className="text-gray-400" /> Activity
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs font-semibold text-gray-500">Total</p>
                                        <p className="text-sm font-bold text-gray-800">{data?.activityData?.reduce((sum, item) => sum + item.value, 0) || 0} min</p>
                                    </div>
                                </div>
                                <div className="flex items-end justify-between">
                                    <h3 className="text-3xl font-bold text-gray-900">{data?.activityData?.[0]?.value || 0} <span className="text-sm font-normal text-gray-500 ml-1">min (today)</span></h3>
                                </div>
                                <div className="h-[60px] w-full mt-2 -mb-2">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={data?.activityData?.length ? data.activityData : [
                                            { name: 'Mar 10', value: 20 }, { name: 'Mar 11', value: 45 },
                                            { name: 'Mar 12', value: 30 }, { name: 'Mar 13', value: 60 },
                                            { name: 'Mar 14', value: 40 }
                                        ]} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                                            <Tooltip content={<CustomActivityTooltip />} cursor={{ fill: '#f3f4f6' }} />
                                            <Bar dataKey="value" fill="#b0a0fa" radius={[4, 4, 0, 0]} barSize={8} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </motion.div>
                        </div>

                        {/* Wellness Index Radar */}
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-[24px] p-6 shadow-sm border border-gray-100 flex flex-col items-center">
                            <div className="w-full flex justify-between items-start mb-2">
                                <div className="flex items-center gap-2 font-semibold text-gray-800">
                                    <span className="text-gray-400 text-lg font-mono leading-none">%</span> Wellness Index
                                </div>
                            </div>
                            <div className="w-full flex items-baseline gap-2 mb-0">
                                <h2 className="text-4xl font-bold text-gray-900">{data?.wellnessIndex || 0}<span className="text-lg font-normal text-gray-500 ml-1">%</span></h2>
                            </div>
                            <div className="flex-1 w-full h-[180px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data?.radarData?.length ? data.radarData : [
                                        { subject: 'Physical', A: 0, fullMark: 100 },
                                        { subject: 'Sleep', A: 0, fullMark: 100 },
                                        { subject: 'Nutrition', A: 0, fullMark: 100 },
                                        { subject: 'Mental', A: 0, fullMark: 100 },
                                        { subject: 'Social', A: 0, fullMark: 100 }
                                    ]}>
                                        <PolarGrid stroke="#e5e7eb" />
                                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 10 }} />
                                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                        <Radar name="Wellness" dataKey="A" stroke="#FF6B00" fill="#FF7A00" fillOpacity={0.4} />
                                        <Tooltip />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>
                        </motion.div>
                    </div>

                    {/* Bottom Row: Sleep Analysis (Dark Theme) */}
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-sidebar rounded-[32px] p-6 text-white shadow-xl flex-1 flex flex-col">
                        <div className="flex justify-between items-center mb-6">
                            <div className="flex items-center gap-2 font-semibold text-gray-200">
                                <Moon size={20} className="text-gray-400" /> Sleep Analysis
                            </div>
                            <div className="flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/5">
                                {['Daily', 'Weekly', 'Monthly'].map(filter => (
                                    <button
                                        key={filter}
                                        onClick={() => setSleepFilter(filter)}
                                        className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${sleepFilter === filter ? 'bg-[#FF7A00] text-white shadow-md' : 'text-gray-400 hover:text-white hover:bg-white/10'
                                            }`}
                                    >
                                        {filter}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex gap-12 mb-6">
                            <div>
                                <h3 className="text-4xl font-bold flex items-center gap-3">
                                    <div className="w-2.5 h-8 bg-[#FF7A00] rounded-full"></div> {data?.sleep?.score || 0}<span className="text-lg font-normal text-gray-400 ml-1">%</span>
                                </h3>
                                <p className="text-sm text-gray-400 mt-1">Sleep Efficiency</p>
                            </div>
                            <div>
                                <h3 className="text-4xl font-bold flex items-center gap-3">
                                    <div className="w-2.5 h-8 bg-vibrant rounded-full"></div> {data?.sleep?.duration || '0h 0m'}
                                </h3>
                                <p className="text-sm text-gray-400 mt-1">Sleep Duration</p>
                            </div>
                        </div>

                        {/* Bar Chart */}
                        <div className="flex-1 mt-4 min-h-[160px] pb-2">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={sleepChartData.length ? sleepChartData : [{ name: 'N/A', efficiency: 0, duration: 0 }]} margin={{ top: 0, right: 0, left: 0, bottom: 0 }} barGap={6}>
                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#9ca3af', fontSize: 12 }}
                                        dy={10}
                                    />
                                    <Tooltip
                                        cursor={{ fill: '#ffffff10' }}
                                        contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '8px' }}
                                        itemStyle={{ color: '#fff' }}
                                    />
                                    {/* Efficiency Bar (Striped/Solid) */}
                                    <Bar dataKey="efficiency" radius={[4, 4, 4, 4]} barSize={12}>
                                        {sleepChartData.map((entry, index) => (
                                            <Cell
                                                key={`cell-1-${index}`}
                                                fill={entry.isCurrent ? '#FF7A00' : 'transparent'}
                                                stroke={entry.isCurrent ? "none" : "#FF7A00"}
                                                strokeWidth={entry.isCurrent ? 0 : 1}
                                                strokeDasharray={entry.isCurrent ? "0" : "2 2"}
                                            />
                                        ))}
                                    </Bar>
                                    {/* Duration Bar (Solid) */}
                                    <Bar dataKey="duration" radius={[4, 4, 4, 4]} barSize={12}>
                                        {sleepChartData.map((entry, index) => (
                                            <Cell
                                                key={`cell-2-${index}`}
                                                fill={entry.isCurrent ? '#b0a0fa' : '#374151'}
                                            />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                </div>
            </div>
        </div>
    );
};

export default Dashboard;
