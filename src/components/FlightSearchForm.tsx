"use client";

import { useState, KeyboardEvent } from "react";
import styles from "./FlightSearchForm.module.css";

interface Props {
    onSearch: (query: string) => void;
    isLoading: boolean;
}

export default function FlightSearchForm({ onSearch, isLoading }: Props) {
    const [query, setQuery] = useState("");

    const handleSearch = () => {
        if (query.trim()) onSearch(query.trim());
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") handleSearch();
    };

    return (
        <div className={styles.formWrapper}>
            <div className={styles.inputRow}>
                <div className={styles.inputGroup}>
                    <svg
                        className={styles.inputIcon}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.9 1.14h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <input
                        id="flight-number-input"
                        className={styles.input}
                        type="text"
                        placeholder="Enter flight number (e.g. AA101, EK215)"
                        value={query}
                        onChange={(e) => setQuery(e.target.value.toUpperCase())}
                        onKeyDown={handleKeyDown}
                        autoComplete="off"
                        aria-label="Flight number"
                    />
                </div>
                <button
                    id="search-button"
                    className={styles.searchButton}
                    onClick={handleSearch}
                    disabled={isLoading || !query.trim()}
                    aria-label="Search flights"
                >
                    {isLoading ? (
                        <span className={styles.spinner} aria-hidden="true" />
                    ) : (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            width="18"
                            height="18"
                        >
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                    )}
                    {isLoading ? "Searching…" : "Search"}
                </button>
            </div>
        </div>
    );
}
