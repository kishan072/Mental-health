import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const MoodDashboard = ({ history }) => {
    // 1. Process Data for Chart
    // Reverse history so it flows left-to-right (oldest to newest)
    const data = [...history].reverse().map(item => ({
        date: new Date(item.date).toLocaleDateString(undefined, { weekday: 'short' }), // e.g., "Mon"
        fullDate: new Date(item.date).toLocaleString(),
        moodVal: item.mood === 'happy' ? 3 :
            item.mood === 'calm' ? 2 :
                item.mood === 'neutral' ? 1 :
                    item.mood === 'sad' ? 0 : -1, // Stress
        mood: item.mood
    }));

    const getMoodLabel = (val) => {
        switch (val) {
            case 3: return 'Happy';
            case 2: return 'Calm';
            case 1: return 'Neutral';
            case 0: return 'Sad';
            case -1: return 'Stressed';
            default: return '';
        }
    };

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div style={{ background: 'rgba(255,255,255,0.9)', padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}>
                    <p style={{ fontWeight: 'bold' }}>{payload[0].payload.fullDate}</p>
                    <p style={{ color: payload[0].color }}>Mood: {payload[0].payload.mood}</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="glass-card animate-fade-in" style={{ marginTop: '0', flex: 1 }}>
            <h2 style={{ marginBottom: '1rem', color: 'hsl(var(--text-main))' }}>Mood Trends</h2>

            {history.length < 2 ? (
                <div style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                    <p>Add a few more entries to see your trend!</p>
                </div>
            ) : (
                <div style={{ width: '100%', height: 250 }}>
                    <ResponsiveContainer>
                        <LineChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" vertical={false} />
                            <XAxis
                                dataKey="date"
                                stroke="hsl(var(--text-muted))"
                                tick={{ fontSize: 12 }}
                                interval="preserveStartEnd"
                            />
                            <YAxis
                                domain={[-1, 3]}
                                ticks={[-1, 0, 1, 2, 3]}
                                tickFormatter={getMoodLabel}
                                stroke="hsl(var(--text-muted))"
                                tick={{ fontSize: 10 }}
                                width={60}
                            />
                            <Tooltip content={<CustomTooltip />} />
                            <Line
                                type="monotone"
                                dataKey="moodVal"
                                stroke="hsl(var(--primary))"
                                strokeWidth={3}
                                dot={{ r: 4, fill: 'hsl(var(--primary))' }}
                                activeDot={{ r: 6 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            )}
        </div>
    );
};

export default MoodDashboard;
