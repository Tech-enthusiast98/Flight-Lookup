"use client";

import { useState } from "react";
import FlightSearchForm from "@/components/FlightSearchForm";
import FlightCard from "@/components/FlightCard";
import type { Flight } from "@/app/api/flights/route";
import styles from "./page.module.css";

type SearchState = "idle" | "loading" | "results" | "error";

export default function HomePage() {
  const [searchState, setSearchState] = useState<SearchState>("idle");
  const [flights, setFlights] = useState<Flight[]>([]);
  const [lastQuery, setLastQuery] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSearch = async (query: string) => {
    setSearchState("loading");
    setLastQuery(query);
    setFlights([]);
    setErrorMsg("");

    try {
      const res = await fetch(`/api/flights?q=${encodeURIComponent(query)}`);
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      setFlights(data.flights);
      setSearchState("results");
    } catch {
      setErrorMsg("Failed to fetch flights. Please try again.");
      setSearchState("error");
    }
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
        <FlightSearchForm onSearch={handleSearch} isLoading={isLoading} />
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
