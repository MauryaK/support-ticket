
"use client";
import { createContext, useContext, useState } from "react";
type SupportTabContextType = {
    activeTab: string;
    setActiveTab: (tab: string) => void;
};

const SupportTabContext = createContext<SupportTabContextType | undefined>(undefined);

export function SupportTabProvider({ children }: { children: React.ReactNode }) {

    const [activeTab, setActiveTab] = useState("1");

    return (
        <SupportTabContext.Provider value={{ activeTab, setActiveTab }}>
            {children}
        </SupportTabContext.Provider>
    );
}

export function useSupportTab() {
    const context = useContext(SupportTabContext);
    if (context === undefined) {
        throw new Error("useSupportTab must be used within a SupportTabProvider");
    }
    return context;
}


