"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import FlightSearchForm from "@/components/FlightSearchForm";
import FlightCard from "@/components/FlightCard";
import type { Flight } from "@/app/api/flights/route";
import styles from "./page.module.css";

const MAX_RECENT = 5;
const STORAGE_KEY = "flight_recent_searches";

type SearchState = "idle" | "loading" | "results" | "error";

function HomePageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [searchState, setSearchState] = useState<SearchState>("idle");
  const [flights, setFlights] = useState<Flight[]>([]);
  const [lastQuery, setLastQuery] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  // Load recent searches from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setRecentSearches(JSON.parse(stored));
    } catch {
      // ignore
    }
  }, []);

  const saveRecentSearch = useCallback((query: string) => {
    setRecentSearches((prev) => {
      const updated = [
        query,
        ...prev.filter((q) => q.toLowerCase() !== query.toLowerCase()),
      ].slice(0, MAX_RECENT);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  }, []);

  const performSearch = useCallback(
    async (query: string) => {
      if (!query.trim()) return;
      setSearchState("loading");
      setLastQuery(query);
      setFlights([]);
      setErrorMsg("");

      // Sync URL
      router.replace(`?q=${encodeURIComponent(query)}`, { scroll: false });

      try {
        const res = await fetch(`/api/flights?q=${encodeURIComponent(query)}`);
        if (!res.ok) throw new Error("API error");
        const data = await res.json();
        setFlights(data.flights);
        setSearchState("results");
        saveRecentSearch(query.toUpperCase());
      } catch {
        setErrorMsg("Failed to fetch flights. Please try again.");
        setSearchState("error");
      }
    },
    [router, saveRecentSearch]
  );

  // On mount: if URL has ?q=, perform that search automatically
  useEffect(() => {
    const q = searchParams.get("q");
    if (q) performSearch(q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRemoveRecent = (query: string) => {
    setRecentSearches((prev) => {
      const updated = prev.filter((q) => q !== query);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const isLoading = searchState === "loading";

  return (
    <main className={styles.main}>
      {/* Background decoration */}
      <div className={styles.bgOrb1} aria-hidden="true" />
      <div className={styles.bgOrb2} aria-hidden="true" />
      <div className={styles.bgGrid} aria-hidden="true" />

      {/* Hero */}
      <header className={styles.hero}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Live Flight Tracker
        </div>
        <h1 className={styles.title}>
          Track Any Flight,{" "}
          <span className={styles.titleAccent}>Instantly</span>
        </h1>
        <p className={styles.subtitle}>
          Enter a flight number to see departure &amp; arrival times, locations,
          and time zones in real time.
        </p>
      </header>

      {/* Search */}
      <section className={styles.searchSection} aria-label="Flight search">
        <FlightSearchForm onSearch={performSearch} isLoading={isLoading} />

        {/* Recent Searches */}
        {recentSearches.length > 0 && (
          <div className={styles.recentSearches} aria-label="Recent searches">
            <span className={styles.recentLabel}>Recent:</span>
            <div className={styles.chipRow}>
              {recentSearches.map((q) => (
                <div key={q} className={styles.chip}>
                  <button
                    className={styles.chipBtn}
                    onClick={() => performSearch(q)}
                    aria-label={`Search again for ${q}`}
                  >
                    ✈ {q}
                  </button>
                  <button
                    className={styles.chipRemove}
                    onClick={() => handleRemoveRecent(q)}
                    aria-label={`Remove ${q} from recent searches`}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Shareable link notice */}
        {searchState === "results" && (
          <p className={styles.shareHint}>
            🔗 Share this search:{" "}
            <span className={styles.shareUrl}>
              {typeof window !== "undefined" ? window.location.href : ""}
            </span>
          </p>
        )}
      </section>

      {/* Results */}
      {searchState !== "idle" && (
        <section
          id="results"
          className={styles.resultsSection}
          aria-label="Search results"
          aria-live="polite"
        >
          {searchState === "loading" && (
            <div className={styles.statusContainer}>
              <div className={styles.loadingRing} />
              <p className={styles.statusText}>Searching for flights…</p>
            </div>
          )}

          {searchState === "error" && (
            <div className={styles.statusContainer}>
              <div className={styles.errorIcon}>!</div>
              <p className={styles.statusText}>{errorMsg}</p>
            </div>
          )}

          {searchState === "results" && (
            <>
              <div className={styles.resultsHeader}>
                <p className={styles.resultsCount}>
                  {flights.length > 0
                    ? `${flights.length} flight${flights.length !== 1 ? "s" : ""} found for "${lastQuery}"`
                    : `No flights found for "${lastQuery}"`}
                </p>
              </div>

              {flights.length === 0 ? (
                <div className={styles.emptyState}>
                  <div className={styles.emptyIcon}>✈</div>
                  <p className={styles.emptyTitle}>No Results</p>
                  <p className={styles.emptySubtitle}>
                    Try a different flight number like AA101, EK215, or BA287.
                  </p>
                </div>
              ) : (
                <div className={styles.cardGrid}>
                  {flights.map((flight) => (
                    <FlightCard key={flight.id} flight={flight} />
                  ))}
                </div>
              )}
            </>
          )}
        </section>
      )}
    </main>
  );
}

export default function HomePage() {
  return (
    <Suspense>
      <HomePageInner />
    </Suspense>
  );
}
