import { NextRequest, NextResponse } from "next/server";

export interface Flight {
    id: string;
    flightNumber: string;
    airline: string;
    status: "On Time" | "Delayed" | "Landed" | "Cancelled" | "Boarding";
    departureAirport: string;
    departureCity: string;
    departureCountry: string;
    departureTime: string; // ISO 8601
    departureTZ: string; // IANA timezone
    arrivalAirport: string;
    arrivalCity: string;
    arrivalCountry: string;
    arrivalTime: string; // ISO 8601
    arrivalTZ: string; // IANA timezone
    duration: string; // e.g. "5h 30m"
}

const MOCK_FLIGHTS: Flight[] = [
    {
        id: "1",
        flightNumber: "AA101",
        airline: "American Airlines",
        status: "On Time",
        departureAirport: "JFK",
        departureCity: "New York",
        departureCountry: "USA",
        departureTime: "2026-02-23T08:00:00-05:00",
        departureTZ: "America/New_York",
        arrivalAirport: "LAX",
        arrivalCity: "Los Angeles",
        arrivalCountry: "USA",
        arrivalTime: "2026-02-23T11:30:00-08:00",
        arrivalTZ: "America/Los_Angeles",
        duration: "5h 30m",
    },
    {
        id: "2",
        flightNumber: "AA202",
        airline: "American Airlines",
        status: "Delayed",
        departureAirport: "ORD",
        departureCity: "Chicago",
        departureCountry: "USA",
        departureTime: "2026-02-23T14:00:00-06:00",
        departureTZ: "America/Chicago",
        arrivalAirport: "MIA",
        arrivalCity: "Miami",
        arrivalCountry: "USA",
        arrivalTime: "2026-02-23T18:15:00-05:00",
        arrivalTZ: "America/New_York",
        duration: "3h 15m",
    },
    {
        id: "3",
        flightNumber: "UA100",
        airline: "United Airlines",
        status: "Boarding",
        departureAirport: "SFO",
        departureCity: "San Francisco",
        departureCountry: "USA",
        departureTime: "2026-02-23T09:30:00-08:00",
        departureTZ: "America/Los_Angeles",
        arrivalAirport: "EWR",
        arrivalCity: "Newark",
        arrivalCountry: "USA",
        arrivalTime: "2026-02-23T18:00:00-05:00",
        arrivalTZ: "America/New_York",
        duration: "5h 30m",
    },
    {
        id: "4",
        flightNumber: "UA305",
        airline: "United Airlines",
        status: "Landed",
        departureAirport: "DEN",
        departureCity: "Denver",
        departureCountry: "USA",
        departureTime: "2026-02-23T06:00:00-07:00",
        departureTZ: "America/Denver",
        arrivalAirport: "LHR",
        arrivalCity: "London",
        arrivalCountry: "UK",
        arrivalTime: "2026-02-23T22:00:00+00:00",
        arrivalTZ: "Europe/London",
        duration: "9h 00m",
    },
    {
        id: "5",
        flightNumber: "BA287",
        airline: "British Airways",
        status: "On Time",
        departureAirport: "LHR",
        departureCity: "London",
        departureCountry: "UK",
        departureTime: "2026-02-23T11:00:00+00:00",
        departureTZ: "Europe/London",
        arrivalAirport: "JFK",
        arrivalCity: "New York",
        arrivalCountry: "USA",
        arrivalTime: "2026-02-23T14:30:00-05:00",
        arrivalTZ: "America/New_York",
        duration: "7h 30m",
    },
    {
        id: "6",
        flightNumber: "BA490",
        airline: "British Airways",
        status: "On Time",
        departureAirport: "LHR",
        departureCity: "London",
        departureCountry: "UK",
        departureTime: "2026-02-23T13:30:00+00:00",
        departureTZ: "Europe/London",
        arrivalAirport: "DXB",
        arrivalCity: "Dubai",
        arrivalCountry: "UAE",
        arrivalTime: "2026-02-24T00:15:00+04:00",
        arrivalTZ: "Asia/Dubai",
        duration: "6h 45m",
    },
    {
        id: "7",
        flightNumber: "EK215",
        airline: "Emirates",
        status: "On Time",
        departureAirport: "DXB",
        departureCity: "Dubai",
        departureCountry: "UAE",
        departureTime: "2026-02-23T03:30:00+04:00",
        departureTZ: "Asia/Dubai",
        arrivalAirport: "SYD",
        arrivalCity: "Sydney",
        arrivalCountry: "Australia",
        arrivalTime: "2026-02-23T22:20:00+11:00",
        arrivalTZ: "Australia/Sydney",
        duration: "13h 50m",
    },
    {
        id: "8",
        flightNumber: "EK501",
        airline: "Emirates",
        status: "Delayed",
        departureAirport: "DXB",
        departureCity: "Dubai",
        departureCountry: "UAE",
        departureTime: "2026-02-23T07:00:00+04:00",
        departureTZ: "Asia/Dubai",
        arrivalAirport: "CDG",
        arrivalCity: "Paris",
        arrivalCountry: "France",
        arrivalTime: "2026-02-23T11:30:00+01:00",
        arrivalTZ: "Europe/Paris",
        duration: "7h 30m",
    },
    {
        id: "9",
        flightNumber: "DL402",
        airline: "Delta Air Lines",
        status: "On Time",
        departureAirport: "ATL",
        departureCity: "Atlanta",
        departureCountry: "USA",
        departureTime: "2026-02-23T07:45:00-05:00",
        departureTZ: "America/New_York",
        arrivalAirport: "NRT",
        arrivalCity: "Tokyo",
        arrivalCountry: "Japan",
        arrivalTime: "2026-02-24T11:10:00+09:00",
        arrivalTZ: "Asia/Tokyo",
        duration: "14h 25m",
    },
    {
        id: "10",
        flightNumber: "SQ321",
        airline: "Singapore Airlines",
        status: "On Time",
        departureAirport: "SIN",
        departureCity: "Singapore",
        departureCountry: "Singapore",
        departureTime: "2026-02-23T23:55:00+08:00",
        departureTZ: "Asia/Singapore",
        arrivalAirport: "JFK",
        arrivalCity: "New York",
        arrivalCountry: "USA",
        arrivalTime: "2026-02-24T06:25:00-05:00",
        arrivalTZ: "America/New_York",
        duration: "18h 30m",
    },
];

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const q = (searchParams.get("q") ?? "").trim().toUpperCase();

    // Simulate network latency
    await new Promise((resolve) => setTimeout(resolve, 400));

    if (!q) {
        return NextResponse.json({ flights: [] });
    }

    const results = MOCK_FLIGHTS.filter((f) =>
        f.flightNumber.toUpperCase().includes(q)
    );

    return NextResponse.json({ flights: results });
}
