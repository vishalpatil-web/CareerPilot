import React, { createContext, useContext, useState, useEffect } from 'react';

type GamificationContextType = {
    xp: number;
    level: number;
    streak: number;
    lastActivityDate: string;
    addXP: (amount: number, reason: string) => void;
    nextLevelXP: number;
    checkInToday: () => void;
};

const GamificationContext = createContext<GamificationContextType | undefined>(undefined);

export const GamificationProvider = ({ children }: { children: React.ReactNode }) => {
    // Persist state to localStorage
    const [xp, setXP] = useState(() => parseInt(localStorage.getItem('career_xp') || '1250'));
    const [streak, setStreak] = useState(() => parseInt(localStorage.getItem('career_streak') || '3'));
    const [lastActivityDate, setLastActivityDate] = useState(() => localStorage.getItem('career_last_activity') || new Date().toISOString().split('T')[0]);

    const getLevel = (xp: number) => Math.floor(xp / 1000) + 1;
    const level = getLevel(xp);
    const nextLevelXP = level * 1000;

    useEffect(() => {
        localStorage.setItem('career_xp', xp.toString());
    }, [xp]);

    useEffect(() => {
        localStorage.setItem('career_streak', streak.toString());
        localStorage.setItem('career_last_activity', lastActivityDate);
    }, [streak, lastActivityDate]);

    const checkInToday = () => {
        const today = new Date().toISOString().split('T')[0];
        const lastDate = lastActivityDate;
        
        if (lastDate === today) {
            return; // Already checked in today
        }
        
        const lastDateObj = new Date(lastDate);
        const todayObj = new Date(today);
        const diffTime = todayObj.getTime() - lastDateObj.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
            // Consecutive day - increase streak
            setStreak(prev => prev + 1);
        } else if (diffDays > 1) {
            // Streak broken - reset to 1
            setStreak(1);
        }
        
        setLastActivityDate(today);
    };

    const addXP = (amount: number, reason: string) => {
        checkInToday(); // Check in when XP is added
        setXP(prev => {
            const newXP = prev + amount;
            const newLevel = getLevel(newXP);
            const oldLevel = getLevel(prev);

            if (newLevel > oldLevel) {
                console.log(`Level Up! You are now Level ${newLevel} 🎉`);
            }
            return newXP;
        });
    };

    return (
        <GamificationContext.Provider value={{ xp, level, streak, lastActivityDate, addXP, nextLevelXP, checkInToday }}>
            {children}
        </GamificationContext.Provider>
    );
};

export const useGamification = () => {
    const context = useContext(GamificationContext);
    if (!context) throw new Error('useGamification must be used within a GamificationProvider');
    return context;
};
