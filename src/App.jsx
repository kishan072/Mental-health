import React, { useState, useEffect } from 'react';
import ChatInterface from './components/ChatInterface';
import MoodDashboard from './components/MoodDashboard';
import Interventions from './components/Interventions';
import BreathingExercise from './components/BreathingExercise';
import GratitudeJar from './components/GratitudeJar';
import PanicButton from './components/PanicButton';
import WelcomePage from './components/WelcomePage';
import { analyzeSentiment } from './utils/sentiment';

function App() {
    const [showWelcome, setShowWelcome] = useState(true);

    const [messages, setMessages] = useState(() => {
        const saved = localStorage.getItem('chatMessages');
        return saved ? JSON.parse(saved) : [
            { id: 1, sender: 'bot', text: "Hi there! I'm your mindful companion. How are you feeling today?", timestamp: Date.now() }
        ];
    });

    const [moodHistory, setMoodHistory] = useState(() => {
        const saved = localStorage.getItem('moodHistory');
        return saved ? JSON.parse(saved) : [];
    });

    const [streak, setStreak] = useState(0);
    const [isTyping, setIsTyping] = useState(false);
    const [showBreathing, setShowBreathing] = useState(false);
    const [needsIntervention, setNeedsIntervention] = useState(false);

    useEffect(() => {
        localStorage.setItem('chatMessages', JSON.stringify(messages));
        localStorage.setItem('moodHistory', JSON.stringify(moodHistory));
    }, [messages, moodHistory]);

    // Streak Logic
    useEffect(() => {
        const lastEntryDate = localStorage.getItem('lastEntryDate');
        const currentStreak = parseInt(localStorage.getItem('streak') || '0');
        const today = new Date().toLocaleDateString();

        if (lastEntryDate !== today) {
            setStreak(currentStreak);
        } else {
            setStreak(currentStreak);
        }
    }, []);

    const updateStreak = () => {
        const today = new Date().toLocaleDateString();
        const lastEntryDate = localStorage.getItem('lastEntryDate');
        let currentStreak = parseInt(localStorage.getItem('streak') || '0');

        if (lastEntryDate !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);

            if (lastEntryDate === yesterday.toLocaleDateString()) {
                currentStreak++;
            } else {
                currentStreak = 1;
            }

            localStorage.setItem('lastEntryDate', today);
            localStorage.setItem('streak', currentStreak.toString());
            setStreak(currentStreak);
        }
    };

    const generateBotResponse = (sentiment, userText) => {
        const lowerText = userText.toLowerCase();

        if (lowerText.includes('exam') || lowerText.includes('test') || lowerText.includes('study')) {
            return "Exams can be stressful. When is your next big deadline? Remember to take breaks.";
        }
        if (lowerText.includes('sleep') || lowerText.includes('tired') || lowerText.includes('insomnia')) {
            return "Sleep is so important for your mind. Have you been getting enough rest lately?";
        }
        if (lowerText.includes('food') || lowerText.includes('eat') || lowerText.includes('appetite')) {
            return "Nourishing your body is key. Have you had a good meal today?";
        }
        if (lowerText.includes('lonely') || lowerText.includes('friend') || lowerText.includes('talk')) {
            return "Feeling disconnected is hard. Is there a friend or family member you could call today?";
        }

        if (sentiment.dominant === 'stress') {
            return "I hear that you're feeling stressed. That sounds really heavy. Remember to take it one step at a time.";
        } else if (sentiment.dominant === 'sad') {
            return "I'm sorry you're feeling down. I'm here for you. Be gentle with yourself today.";
        } else if (sentiment.dominant === 'happy') {
            return "That's wonderful! I'm so glad to hear you're feeling good. Hold onto that feeling!";
        } else if (sentiment.dominant === 'calm') {
            return "It sounds like you're in a good headspace. Peaceful moments are so valuable.";
        } else {
            return "I see. Tell me more about that if you'd like.";
        }
    };

    const handleSendMessage = (text) => {
        const userMsg = { id: Date.now(), sender: 'user', text, timestamp: Date.now() };
        setMessages(prev => [...prev, userMsg]);
        setIsTyping(true);

        const result = analyzeSentiment(text);

        if (result.dominant !== 'neutral') {
            const newMoodEntry = {
                id: Date.now(),
                date: new Date().toISOString(),
                mood: result.dominant,
                scores: result.scores
            };
            setMoodHistory(prev => [newMoodEntry, ...prev]);
            updateStreak();
        }

        setNeedsIntervention(result.needsIntervention);

        setTimeout(() => {
            const responseText = generateBotResponse(result, text);
            const botMsg = { id: Date.now() + 1, sender: 'bot', text: responseText, timestamp: Date.now() };
            setMessages(prev => [...prev, botMsg]);
            setIsTyping(false);
        }, 1500);
    };

    if (showWelcome) {
        return <WelcomePage onStart={() => setShowWelcome(false)} />;
    }

    return (
        <div className="app-container" style={{
            padding: '20px',
            maxWidth: '1000px',
            margin: '0 auto',
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column'
        }}>
            <header style={{
                textAlign: 'center',
                marginBottom: '2rem',
                paddingtop: '1rem',
                position: 'relative'
            }}>
                <div style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    background: 'rgba(255,255,255,0.5)',
                    padding: '5px 10px',
                    borderRadius: '20px',
                    fontSize: '0.9rem',
                    fontWeight: 'bold',
                    color: 'hsl(var(--accent))'
                }}>
                    🔥 {streak} Day Streak
                </div>

                <h1 style={{
                    fontSize: '2.5rem',
                    marginBottom: '0.5rem',
                    background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    Mindful Journal
                </h1>
            </header>

            <main style={{
                display: 'grid',
                gridTemplateColumns: '1fr 350px',
                gap: '2rem',
                alignItems: 'start'
            }}>
                <section>
                    {showBreathing ? (
                        <BreathingExercise onClose={() => setShowBreathing(false)} />
                    ) : (
                        <ChatInterface
                            onSendMessage={handleSendMessage}
                            messages={messages}
                            isTyping={isTyping}
                        />
                    )}
                </section>

                <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {needsIntervention && !showBreathing && (
                        <Interventions onStartBreathing={() => setShowBreathing(true)} />
                    )}
                    <MoodDashboard history={moodHistory} />
                    <GratitudeJar />
                </aside>
            </main>

            <PanicButton />

            <style>{`
        @media (max-width: 800px) {
          main {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </div>
    );
}

export default App;
