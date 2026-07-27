import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useState,
    
} from "react";
import type{ReactNode} from 'react'
/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

export interface Permission {
    id: number;
    action: string;
}

export interface Role {
    id: number;
    name: string;
    permissions: Permission[];
}

export interface AuthUser {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    roleId: number;
}

interface AuthContextType {
    user: AuthUser | null;
    accessToken: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;

    login: (
        accessToken: string,
        user: AuthUser
    ) => void;

    logout: () => void;
}

/* -------------------------------------------------------------------------- */
/*                                Create Context                              */
/* -------------------------------------------------------------------------- */

const AuthContext = createContext<AuthContextType | undefined>(
    undefined
);

/* -------------------------------------------------------------------------- */
/*                               Provider Props                               */
/* -------------------------------------------------------------------------- */

interface AuthProviderProps {
    children: ReactNode;
}

/* -------------------------------------------------------------------------- */
/*                               Auth Provider                                */
/* -------------------------------------------------------------------------- */

export const AuthProvider = ({
    children,
}: AuthProviderProps) => {
    const [user, setUser] =
        useState<AuthUser | null>(null);

    const [accessToken, setAccessToken] =
        useState<string | null>(null);

    const [isLoading, setIsLoading] =
        useState(true);

    /* ---------------------------------------------------------------------- */
    /*                          Restore Session                               */
    /* ---------------------------------------------------------------------- */

    useEffect(() => {
        const token =
            localStorage.getItem("accessToken");

        const storedUser =
            localStorage.getItem("user");

        if (token && storedUser) {
            setAccessToken(token);
            setUser(JSON.parse(storedUser));
        }

        setIsLoading(false);
    }, []);

    /* ---------------------------------------------------------------------- */
    /*                                 Login                                  */
    /* ---------------------------------------------------------------------- */

    const login = (
        token: string,
        loggedInUser: AuthUser
    ) => {
        setAccessToken(token);
        setUser(loggedInUser);

        localStorage.setItem(
            "accessToken",
            token
        );

        localStorage.setItem(
            "user",
            JSON.stringify(loggedInUser)
        );
    };

    /* ---------------------------------------------------------------------- */
    /*                                Logout                                  */
    /* ---------------------------------------------------------------------- */

    const logout = () => {
        setAccessToken(null);
        setUser(null);

        localStorage.removeItem(
            "accessToken"
        );

        localStorage.removeItem("user");
    };

    /* ---------------------------------------------------------------------- */
    /*                             Context Value                              */
    /* ---------------------------------------------------------------------- */

    const value = useMemo(
        () => ({
            user,
            accessToken,
            isAuthenticated:
                !!accessToken,
            isLoading,
            login,
            logout,
        }),
        [
            user,
            accessToken,
            isLoading,
        ]
    );

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

/* -------------------------------------------------------------------------- */
/*                                Custom Hook                                 */
/* -------------------------------------------------------------------------- */

export const useAuth = () => {
    const context =
        useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used inside AuthProvider"
        );
    }

    return context;
};