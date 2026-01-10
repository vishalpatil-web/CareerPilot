import React, { createContext, useContext, useState, useEffect } from 'react';

export type WidgetId = 'stats' | 'nudges' | 'recommendations' | 'salary' | 'mentor' | 'badges' | 'streak';

type DashboardLayoutContextType = {
    visibleWidgets: Record<WidgetId, boolean>;
    toggleWidget: (id: WidgetId) => void;
    resetLayout: () => void;
};

const defaultLayout: Record<WidgetId, boolean> = {
    stats: true,
    nudges: true,
    recommendations: true,
    salary: true,
    mentor: true,
    badges: true,
    streak: true,
    // Add more widgets here
};

const DashboardLayoutContext = createContext<DashboardLayoutContextType | undefined>(undefined);

export const DashboardLayoutProvider = ({ children }: { children: React.ReactNode }) => {
    const [visibleWidgets, setVisibleWidgets] = useState<Record<WidgetId, boolean>>(() => {
        const saved = localStorage.getItem('dashboard_layout');
        return saved ? JSON.parse(saved) : defaultLayout;
    });

    useEffect(() => {
        localStorage.setItem('dashboard_layout', JSON.stringify(visibleWidgets));
    }, [visibleWidgets]);

    const toggleWidget = (id: WidgetId) => {
        setVisibleWidgets(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    const resetLayout = () => setVisibleWidgets(defaultLayout);

    return (
        <DashboardLayoutContext.Provider value={{ visibleWidgets, toggleWidget, resetLayout }}>
            {children}
        </DashboardLayoutContext.Provider>
    );
};

export const useDashboardLayout = () => {
    const context = useContext(DashboardLayoutContext);
    if (!context) throw new Error('useDashboardLayout must be used within a DashboardLayoutProvider');
    return context;
};
