import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'sonner';

type GamificationContextType = {
    xp: number;
    level: number;
    streak: number;
    addXP: (amount: number, reason: string) => void;
    nextLevelXP: number;
};

const GamificationContext = createContext<GamificationContextType | undefined>(undefined);

export const GamificationProvider = ({ children }: { children: React.ReactNode }) => {
    // Persist state to localStorage
    const [xp, setXP] = useState(() => parseInt(localStorage.getItem('career_xp') || '1250'));
    const [streak] = useState(() => parseInt(localStorage.getItem('career_streak') || '3'));

    const getLevel = (xp: number) => Math.floor(xp / 1000) + 1;
    const level = getLevel(xp);
    const nextLevelXP = level * 1000;

    useEffect(() => {
        localStorage.setItem('career_xp', xp.toString());
    }, [xp]);

    const addXP = (amount: number, reason: string) => {
        setXP(prev => {
            const newXP = prev + amount;
            const newLevel = getLevel(newXP);
            const oldLevel = getLevel(prev);

            if (newLevel > oldLevel) {
                toast.success(`Level Up! You are now Level ${newLevel} 🎉`, {
                    description: "Keep pushing towards your career goals!",
                    duration: 4000,
                });
            } else {
                toast.success(`+${amount} XP`, {
                    description: reason,
                });
            }
            return newXP;
        });
    };

    return (
        <GamificationContext.Provider value={{ xp, level, streak, addXP, nextLevelXP }}>
            {children}
        </GamificationContext.Provider>
    );
};

export const useGamification = () => {
    const context = useContext(GamificationContext);
    if (!context) throw new Error('useGamification must be used within a GamificationProvider');
    return context;
};
