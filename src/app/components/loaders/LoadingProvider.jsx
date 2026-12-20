
"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
} from "react";

import { usePathname } from "next/navigation";

import DXMLoader from "./DXMLoader";
import metalFacts from "../../../metalFacts";

const LoadingContext = createContext(null);

const MIN_LOADING_TIME = 1300;
const MAX_LOADING_TIME = 8000;

export function useGlobalLoader() {
    const context = useContext(LoadingContext);

    if (!context) {
        throw new Error(
            "useGlobalLoader must be used inside LoadingProvider"
        );
    }

    return context;
}

export default function LoadingProvider({ children }) {
    const pathname = usePathname();

    const [isLoading, setIsLoading] = useState(false);
    const [currentFact, setCurrentFact] = useState(null);

    const previousPath = useRef(pathname);
    const loadingStartedAt = useRef(null);
    const hideTimeout = useRef(null);
    const safetyTimeout = useRef(null);

    const clearTimers = () => {
        if (hideTimeout.current) {
            clearTimeout(hideTimeout.current);
            hideTimeout.current = null;
        }

        if (safetyTimeout.current) {
            clearTimeout(safetyTimeout.current);
            safetyTimeout.current = null;
        }
    };

    const hideLoader = useCallback(() => {
        const elapsed =
            Date.now() - loadingStartedAt.current;

        const remaining = Math.max(
            0,
            MIN_LOADING_TIME - elapsed
        );

        if (hideTimeout.current) {
            clearTimeout(hideTimeout.current);
        }

        hideTimeout.current = setTimeout(() => {
            setIsLoading(false);
            loadingStartedAt.current = null;
            hideTimeout.current = null;
        }, remaining);
    }, []);

    const startLoading = useCallback(() => {
        clearTimers();

        const randomIndex = Math.floor(
            Math.random() * metalFacts.length
        );

        loadingStartedAt.current = Date.now();

        setCurrentFact(metalFacts[randomIndex]);
        setIsLoading(true);

        safetyTimeout.current = setTimeout(() => {
            setIsLoading(false);
            loadingStartedAt.current = null;
            clearTimers();
        }, MAX_LOADING_TIME);
    }, []);

    useEffect(() => {
        if (previousPath.current !== pathname) {
            previousPath.current = pathname;

            if (loadingStartedAt.current !== null) {
                hideLoader();
            }
        }
    }, [pathname, hideLoader]);

    useEffect(() => {
        return () => {
            clearTimers();
        };
    }, []);

    return (
        <LoadingContext.Provider value={{ startLoading }}>
            {children}

            {isLoading && (
                <DXMLoader fact={currentFact} />
            )}
        </LoadingContext.Provider>
    );
}
