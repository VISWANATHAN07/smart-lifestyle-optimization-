import express from 'express';
import auth from '../middleware/auth.js';
import Activity from '../models/Activity.js';
import User from '../models/User.js';
import Sleep from '../models/Sleep.js';
import Nutrition from '../models/Nutrition.js';
import Health from '../models/Health.js';

const router = express.Router();

router.get('/', auth, async (req, res) => {
    try {
        const userId = req.user.id;
        
        // 1. Get recent Activity
        const recentActivities = await Activity.find({ user: userId }).sort({ date: -1 }).limit(7);
        const steps = recentActivities.reduce((acc, act) => acc + (act.steps || (act.type === 'Walking' || act.type === 'Running' ? (act.duration * 100) : 0)), 0);
        const activeCalories = recentActivities.reduce((acc, act) => acc + (act.calories || 0), 0);
        
        const activityData = recentActivities.map(a => ({
            name: new Date(a.date).toLocaleDateString('en-US', { weekday: 'short' }),
            value: a.duration || 0,
            calories: a.calories || 0
        })).reverse();

        // 2. Get recent Sleep
        const recentSleeps = await Sleep.find({ user: userId }).sort({ date: -1 }).limit(7);
        const latestSleep = recentSleeps[0];
        
        const qualityMap = { 'Excellent': 100, 'Good': 80, 'Fair': 60, 'Poor': 40 };
        const getSleepScore = (sleep) => sleep ? qualityMap[sleep.quality] || sleep.score || 0 : 0;
        
        const sleepDuration = latestSleep ? `${Math.floor(latestSleep.duration)}h ${Math.round((latestSleep.duration % 1) * 60)}m` : '0h 0m';
        const sleepEfficiency = getSleepScore(latestSleep);
        
        const sleepData = recentSleeps.map(s => ({
            name: new Date(s.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            duration: s.duration || 0,
            efficiency: getSleepScore(s),
            isCurrent: s._id.toString() === latestSleep?._id.toString()
        })).reverse();

        // 3. Get recent Health (Vitals)
        const recentVitals = await Health.find({ user: userId }).sort({ date: -1 }).limit(7);
        const latestVital = recentVitals[0];
        const currentHeartRate = latestVital ? latestVital.heartRate : 0;
        const avgHeartRate = recentVitals.length > 0 
            ? Math.round(recentVitals.reduce((acc, v) => acc + v.heartRate, 0) / recentVitals.length)
            : 0;

        const heartRateData = recentVitals.map(v => ({
            name: new Date(v.date).toLocaleDateString('en-US', { weekday: 'short' }),
            value: v.heartRate
        })).reverse();

        // 4. Get recent Nutrition
        const recentNutrition = await Nutrition.find({ user: userId }).sort({ date: -1 }).limit(7);
        const latestNutrition = recentNutrition[0];
        const dailyCalories = latestNutrition ? latestNutrition.calories : 0;

        // 5. Calculate overall Wellness Index
        // This radar chart will need Physical, Mental (mocked for now or tied to sleep quality), Sleep, Nutrition
        const physicalScore = recentActivities.length > 0 ? Math.min(100, recentActivities.length * 15) : 0;
        const sleepScore = getSleepScore(latestSleep);
        const nutritionScore = dailyCalories > 1500 && dailyCalories < 2500 ? 90 : (dailyCalories > 0 ? 60 : 0);
        
        const mentalScore = latestSleep ? Math.max(0, sleepScore - 10) : 0;
        const socialScore = recentActivities.length > 0 ? 50 : 0;

        const overallWellness = Math.round((physicalScore + sleepScore + nutritionScore) / 3) || 0;

        const dashboardData = {
            activityRate: {
                progress: physicalScore,
                steps: steps,
                calories: activeCalories
            },
            activityData: activityData,
            sleep: {
                score: sleepEfficiency,
                duration: sleepDuration
            },
            sleepData: sleepData,
            heartRate: {
                current: currentHeartRate,
                average: avgHeartRate,
            },
            heartRateData: heartRateData,
            nutrition: {
                calories: dailyCalories
            },
            wellnessIndex: overallWellness,
            radarData: [
                { subject: 'Physical', A: physicalScore, fullMark: 100 },
                { subject: 'Sleep', A: sleepScore, fullMark: 100 },
                { subject: 'Nutrition', A: nutritionScore, fullMark: 100 },
                { subject: 'Mental', A: mentalScore, fullMark: 100 },
                { subject: 'Social', A: socialScore, fullMark: 100 }
            ]
        };

        res.json(dashboardData);
    } catch (err) {
        console.error("Dashboard Aggregation Error:", err);
        res.status(500).json({ message: 'Server Error aggregating dashboard data' });
    }
});

export default router;
