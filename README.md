# ✈️ Flight Lookup

A modern, real-time flight tracking web app built with **Next.js 15** and **TypeScript**. Search for any flight by number and instantly see departure & arrival details, time zones, durations, and live status.

![Flight Lookup Screenshot](./public/screenshot.png)

---

## 🚀 Features

- 🔍 **Smart Search** — Search by flight number (e.g. `EK215`, `AA101`)
- 🕐 **Time Zone Display** — Shows both local departure & arrival times with IANA timezone labels
- 📍 **Route Details** — Airport codes, city, and country for every flight
- 🟢 **Live Status Badges** — On Time, Delayed, Boarding, Landed, Cancelled
- 🕓 **Recent Searches** — Instantly re-run your last 5 searches from quick-access chips
- 🔗 **Shareable Links** — Every search updates the URL (`?q=EK215`) so you can share or bookmark results
- ⚡ **Blazing Fast** — Built on the Next.js App Router with server-side API routes

---

## 🛠️ Tech Stack

| Layer      | Technology                |
|------------|---------------------------|
| Framework  | Next.js 15 (App Router)   |
| Language   | TypeScript                |
| Styling    | CSS Modules               |
| API        | Next.js Route Handlers    |
| Data       | Mock flight data (in-memory) |

---

## 📦 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Tech-enthusiast98/Flight-Lookup.git
cd Flight-Lookup

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔎 Searchable Flights (Mock Data)

| Flight    | Airline             | Route             | Status   |
|-----------|---------------------|-------------------|----------|
| AA101     | American Airlines   | JFK → LAX         | On Time  |
| AA202     | American Airlines   | ORD → MIA         | Delayed  |
| UA100     | United Airlines     | SFO → EWR         | Boarding |
| UA305     | United Airlines     | DEN → LHR         | Landed   |
| BA287     | British Airways     | LHR → JFK         | On Time  |
| BA490     | British Airways     | LHR → DXB         | On Time  |
| EK215     | Emirates            | DXB → SYD         | On Time  |
| EK501     | Emirates            | DXB → CDG         | Delayed  |
| DL402     | Delta Air Lines     | ATL → NRT         | On Time  |
| SQ321     | Singapore Airlines  | SIN → JFK         | On Time  |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/flights/route.ts   # Mock flight API endpoint
│   ├── page.tsx               # Main search page
│   ├── page.module.css        # Page styles
│   ├── globals.css            # Global styles
│   └── layout.tsx             # Root layout
├── components/
│   ├── FlightCard.tsx         # Flight result card
│   ├── FlightCard.module.css
│   ├── FlightSearchForm.tsx   # Search input form
│   └── FlightSearchForm.module.css
```

---

## 📄 License

MIT
