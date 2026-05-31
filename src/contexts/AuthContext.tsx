// AuthContext.tsx
import React, { createContext, useState, useEffect } from "react";

export type UserRole = "customer" | "artisan" | "researcher" | "admin";

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    avatar?: string;
    wilaya?: string;
}

export interface AuthContextType {
    user: User | null;
    isLoggedIn: boolean;
    login: (email: string, password?: string) => Promise<User>;
    register: (email: string, password: string, fullName: string, role: UserRole, wilaya?: string) => Promise<void>;
    logout: () => Promise<void>;
    isLoading: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STATIC_USERS: Record<string, User & { password: string }> = {
    "admin@diwan.dz": {
        id: "admin-1",
        name: "إدارة المنصة",
        email: "admin@diwan.dz",
        password: "admin",
        role: "admin",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=admin"
    },
    "artisan@diwan.dz": {
        id: "artisan-1",
        name: "الحاج محمد",
        email: "artisan@diwan.dz",
        password: "artisan",
        role: "artisan",
        wilaya: "تيزي وزو",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artisan"
    },
    "researcher@diwan.dz": {
        id: "researcher-1",
        name: "د. أمينة",
        email: "researcher@diwan.dz",
        password: "researcher",
        role: "researcher",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=researcher"
    },
    "user@diwan.dz": {
        id: "user-1",
        name: "ياسين",
        email: "user@diwan.dz",
        password: "password",
        role: "customer",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=user"
    }
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const savedUser = localStorage.getItem("diwan_user");
        if (savedUser) {
            try {
                setUser(JSON.parse(savedUser));
            } catch (e) {
                console.error("Failed to parse saved user", e);
            }
        }
        setIsLoading(false);
    }, []);

    const login = async (email: string, password?: string): Promise<User> => {
        setIsLoading(true);
        try {
            // Check against static users
            const staticUser = STATIC_USERS[email.toLowerCase()];
            if (staticUser && (password === staticUser.password || !password)) {
                const { password: _, ...userWithoutPassword } = staticUser;
                setUser(userWithoutPassword);
                localStorage.setItem("diwan_user", JSON.stringify(userWithoutPassword));
                return userWithoutPassword;
            }

            // Fallback for any other login (mock success)
            const mockUser: User = {
                id: "mock-id-" + Math.random().toString(36).substr(2, 9),
                name: email.split("@")[0] || "User",
                email: email,
                role: "customer",
                avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
            };
            setUser(mockUser);
            localStorage.setItem("diwan_user", JSON.stringify(mockUser));
            return mockUser;
        } finally {
            setIsLoading(false);
        }
    };

    const register = async (email: string, password: string, fullName: string, role: UserRole, wilaya?: string) => {
        setIsLoading(true);
        try {
            // Mock register: always succeeds
            const mockUser: User = {
                id: "mock-id-" + Math.random().toString(36).substr(2, 9),
                name: fullName,
                email: email,
                role: role,
                wilaya: wilaya,
                avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
            };
            setUser(mockUser);
            localStorage.setItem("diwan_user", JSON.stringify(mockUser));
        } finally {
            setIsLoading(false);
        }
    };

    const logout = async () => {
        setUser(null);
        localStorage.removeItem("diwan_user");
    };

    return (
        <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, register, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
};
