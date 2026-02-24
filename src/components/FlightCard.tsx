import type { Flight } from "@/app/api/flights/route";
import styles from "./FlightCard.module.css";

const STATUS_CONFIG: Record<
    Flight["status"],
    { color: string; dot: string }
> = {
    "On Time": { color: "#22c55e", dot: "#16a34a" },
    Delayed: { color: "#f59e0b", dot: "#d97706" },
    Landed: { color: "#6366f1", dot: "#4f46e5" },
    Cancelled: { color: "#ef4444", dot: "#dc2626" },
    Boarding: { color: "#06b6d4", dot: "#0891b2" },
};

function formatTime(iso: string, tz: string): string {
    try {
        return new Date(iso).toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
            timeZone: tz,
        });
    } catch {
        return iso;
    }
}

function formatDate(iso: string, tz: string): string {
    try {
        return new Date(iso).toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
            year: "numeric",
            timeZone: tz,
        });
    } catch {
        return iso;
    }
}

function shortTZ(tz: string): string {
    try {
        const parts = new Intl.DateTimeFormat("en-US", {
            timeZoneName: "short",
            timeZone: tz,
        })
            .formatToParts(new Date())
            .find((p) => p.type === "timeZoneName");
        return parts?.value ?? tz;
    } catch {
        return tz;
    }
}

interface Props {
    flight: Flight;
}

export default function FlightCard({ flight }: Props) {
    const statusCfg = STATUS_CONFIG[flight.status] ?? STATUS_CONFIG["On Time"];

    return (
        <article className={styles.card} aria-label={`Flight ${flight.flightNumber}`}>
            {/* Header */}
            <div className={styles.cardHeader}>
                <div className={styles.airlineInfo}>
                    <div className={styles.airlineLogo}>
                        {flight.airline.charAt(0)}
                    </div>
                    <div>
                        <p className={styles.airlineName}>{flight.airline}</p>
                        <p className={styles.flightNumber}>{flight.flightNumber}</p>
                    </div>
                </div>
                <span
                    className={styles.statusBadge}
                    style={{
                        color: statusCfg.color,
                        borderColor: statusCfg.color + "40",
                        backgroundColor: statusCfg.color + "18",
                    }}
                >
                    <span
                        className={styles.statusDot}
                        style={{ backgroundColor: statusCfg.dot }}
                    />
                    {flight.status}
                </span>
            </div>

            {/* Route */}
            <div className={styles.route}>
                {/* Departure */}
                <div className={styles.airport}>
                    <span className={styles.airportCode}>{flight.departureAirport}</span>
                    <span className={styles.cityName}>
                        {flight.departureCity}, {flight.departureCountry}
                    </span>
                    <span className={styles.time}>
                        {formatTime(flight.departureTime, flight.departureTZ)}
                    </span>
                    <span className={styles.date}>
                        {formatDate(flight.departureTime, flight.departureTZ)}
                    </span>
                    <span className={styles.timezone}>
                        {shortTZ(flight.departureTZ)}
                        <span className={styles.tzFull}> · {flight.departureTZ}</span>
                    </span>
                </div>

                {/* Path */}
                <div className={styles.pathContainer}>
                    <div className={styles.pathLine}>
                        <div className={styles.pathDot} />
                        <div className={styles.pathTrack} />
                        <svg
                            className={styles.planeIcon}
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                        >
                            <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                        </svg>
                        <div className={styles.pathTrack} />
                        <div className={styles.pathDot} />
                    </div>
                    <span className={styles.duration}>{flight.duration}</span>
                </div>

                {/* Arrival */}
                <div className={`${styles.airport} ${styles.airportRight}`}>
                    <span className={styles.airportCode}>{flight.arrivalAirport}</span>
                    <span className={styles.cityName}>
                        {flight.arrivalCity}, {flight.arrivalCountry}
                    </span>
                    <span className={styles.time}>
                        {formatTime(flight.arrivalTime, flight.arrivalTZ)}
                    </span>
                    <span className={styles.date}>
                        {formatDate(flight.arrivalTime, flight.arrivalTZ)}
                    </span>
                    <span className={styles.timezone}>
                        {shortTZ(flight.arrivalTZ)}
                        <span className={styles.tzFull}> · {flight.arrivalTZ}</span>
                    </span>
                </div>
            </div>
        </article>
    );
}
