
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

    const [isLoading, setIsLoading] = useState(true);
    const [currentFact, setCurrentFact] = useState(null);

    const previousPath = useRef(pathname);
    const loadingStartedAt = useRef(null);

    const hideTimeout = useRef(null);
    const safetyTimeout = useRef(null);

    // Clear all active timers
    const clearTimers = useCallback(() => {
        if (hideTimeout.current !== null) {
            clearTimeout(hideTimeout.current);
            hideTimeout.current = null;
        }

        if (safetyTimeout.current !== null) {
            clearTimeout(safetyTimeout.current);
            safetyTimeout.current = null;
        }
    }, []);

    // Hide loader after minimum display duration
    const hideLoader = useCallback(() => {
        if (loadingStartedAt.current === null) return;

        const elapsed =
            Date.now() - loadingStartedAt.current;

        const remaining = Math.max(
            0,
            MIN_LOADING_TIME - elapsed
        );

        if (hideTimeout.current !== null) {
            clearTimeout(hideTimeout.current);
        }

        hideTimeout.current = setTimeout(() => {
            setIsLoading(false);

            loadingStartedAt.current = null;
            hideTimeout.current = null;

            if (safetyTimeout.current !== null) {
                clearTimeout(safetyTimeout.current);
                safetyTimeout.current = null;
            }
        }, remaining);
    }, []);

    // Start loader manually before navigation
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
            safetyTimeout.current = null;

            if (hideTimeout.current !== null) {
                clearTimeout(hideTimeout.current);
                hideTimeout.current = null;
            }
        }, MAX_LOADING_TIME);
    }, [clearTimers]);

    // Initial website loading
    useEffect(() => {
        loadingStartedAt.current = Date.now();

        // Select random fact after initial render
        const factTimer = setTimeout(() => {
            const randomIndex = Math.floor(
                Math.random() * metalFacts.length
            );

            setCurrentFact(metalFacts[randomIndex]);
        }, 0);

        // Maximum safety duration
        safetyTimeout.current = setTimeout(() => {
            setIsLoading(false);
            loadingStartedAt.current = null;
            safetyTimeout.current = null;

            if (hideTimeout.current !== null) {
                clearTimeout(hideTimeout.current);
                hideTimeout.current = null;
            }
        }, MAX_LOADING_TIME);

        // Schedule normal initial loader dismissal
        hideLoader();

        return () => {
            clearTimeout(factTimer);
            clearTimers();
        };
    }, [hideLoader, clearTimers]);

    // Handle internal route navigation
    useEffect(() => {
        if (previousPath.current !== pathname) {
            previousPath.current = pathname;

            if (loadingStartedAt.current !== null) {
                hideLoader();
            }
        }
    }, [pathname, hideLoader]);

    // Final cleanup
    useEffect(() => {
        return () => {
            clearTimers();
        };
    }, [clearTimers]);

    return (
        <LoadingContext.Provider value={{ startLoading }}>
            {children}

            {isLoading && (
                <DXMLoader fact={currentFact} />
            )}
        </LoadingContext.Provider>
    );
}
