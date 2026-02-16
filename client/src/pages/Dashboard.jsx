import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, Flame, Clock, Droplets } from 'lucide-react';

const Dashboard = () => {
    const { user } = useAuth();
    const [activities, setActivities] = useState([]);
    const [stats, setStats] = useState({
        calories: 0,
        duration: 0,
        duration: 0,
        workouts: 0,
    });
    const [streak, setStreak] = useState(0);

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const res = await api.get('/user/me');
                // Update user context or local state if needed for streak, 
                // but simpler to just use the one from AuthContext if we kept it updated.
                // However, AuthContext user is from login. Let's update local stats or context.
                // For now, let's just fetch activities and rely on that, 
                // BUT we need the streak from the user object.
                // Let's assume we want to show the streak from the latest user object.
                setStreak(res.data.streak || 0);
            } catch (err) {
                console.error('Error fetching user:', err);
            }
        };

        const fetchActivities = async () => {
            try {
                const res = await api.get('/activities');
                setActivities(res.data);
                calculateStats(res.data);
            } catch (err) {
                console.error('Error fetching activities:', err);
            }
        };
        fetchUserData();
        fetchActivities();
    }, []);

    const calculateStats = (data) => {
        const totalCalories = data.reduce((acc, curr) => acc + (curr.calories || 0), 0);
        const totalDuration = data.reduce((acc, curr) => acc + (curr.duration || 0), 0);
        setStats({
            calories: totalCalories,
            duration: totalDuration,
            workouts: data.length,
        });
    };

    // Prepare chart data (simple aggregation by date)
    const chartData = activities.slice(0, 7).reverse().map(a => ({
        name: new Date(a.date).toLocaleDateString('en-US', { disable: 'short' }),
        duration: a.duration
    }));

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Hello, {user?.username}</h1>
                    <p className="text-muted-foreground">Here's your daily activity summary</p>
                </div>
                <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity">
                    Add Activity
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon={Flame} title="Calories Burned" value={`${stats.calories} kcal`} color="text-orange-500" />
                <StatCard icon={Clock} title="Active Minutes" value={`${stats.duration} min`} color="text-blue-500" />
                <StatCard icon={Activity} title="Current Streak" value={`${streak} days`} color="text-emerald-500" />
                <StatCard icon={Droplets} title="Water Intake" value="2.5 L" color="text-cyan-500" />
            </div>

            {/* Chart Section */}
            <div className="glass p-6 rounded-2xl">
                <h3 className="text-xl font-bold mb-4">Activity Trends</h3>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData}>
                            <defs>
                                <linearGradient id="colorDuration" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                            <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}m`} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151' }}
                                itemStyle={{ color: '#f3f4f6' }}
                            />
                            <Area type="monotone" dataKey="duration" stroke="#3b82f6" fillOpacity={1} fill="url(#colorDuration)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Recent Activities */}
            <div className="glass p-6 rounded-2xl">
                <h3 className="text-xl font-bold mb-4">Recent Activities</h3>
                <div className="space-y-4">
                    {activities.length === 0 ? (
                        <p className="text-muted-foreground">No activities recorded yet.</p>
                    ) : (
                        activities.map((activity) => (
                            <div key={activity._id} className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl hover:bg-secondary transition-colors">
                                <div className="flex items-center space-x-4">
                                    <div className="p-3 bg-primary/10 rounded-full text-primary">
                                        <Activity size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">{activity.type}</h4>
                                        <p className="text-sm text-muted-foreground">{new Date(activity.date).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold">{activity.duration} min</p>
                                    <p className="text-sm text-muted-foreground">{activity.calories} kcal</p>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ icon: Icon, title, value, color }) => (
    <div className="bg-card p-6 rounded-2xl border border-border flex items-center space-x-4">
        <div className={`p-3 rounded-full bg-secondary ${color}`}>
            <Icon size={24} />
        </div>
        <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <h4 className="text-2xl font-bold">{value}</h4>
        </div>
    </div>
);

export default Dashboard;
