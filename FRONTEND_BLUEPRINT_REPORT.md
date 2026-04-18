# Frontend Structural Report: AcuSense-AI

## 1. Project Overview

### Framework and Build System
- Framework: React 19 with Vite 8.
- Routing: React Router DOM v7 using `BrowserRouter` and client-side routes.
- Visualization: Recharts.
- Animation: Framer Motion.
- Icons: Lucide React.
- Styling: Tailwind CSS v4 support plus custom CSS utilities and inline styles.

### How the App Starts
- HTML shell: [index.html](index.html)
- JavaScript entry: [src/main.jsx](src/main.jsx)
- App root: [src/App.jsx](src/App.jsx)
- Global wrapper: `React.StrictMode` -> `BrowserRouter` -> `App`
- Main DOM mount node: `#root`

### Runtime Model
- The frontend is a fully client-side demo/simulation app.
- There are no live API calls, backend fetches, auth flows, or websocket connections in the source.
- All live behavior is generated locally through the simulation context.

## 2. Folder Structure

### Top-Level
- [index.html](index.html): HTML entry point, fonts, root mount, and metadata.
- [package.json](package.json): dependencies and Vite scripts.
- [vite.config.js](vite.config.js): Vite config with React and Tailwind plugins.
- [tsconfig.json](tsconfig.json): TypeScript tooling config, even though source is JSX.
- [README.md](README.md): product description and documented but unimplemented backend endpoints.

### Source Tree
- [src/main.jsx](src/main.jsx): app bootstrap.
- [src/App.jsx](src/App.jsx): route shell and global provider.
- [src/index.css](src/index.css): theme tokens, utilities, and animations.
- [src/context/SimulationContext.jsx](src/context/SimulationContext.jsx): global simulation state.
- [src/components/](src/components): reusable UI widgets.
- [src/pages/](src/pages): route-level pages.
- [src/assets/](src/assets): local static assets.

## 3. Routes Map

| Route | File | Purpose |
|---|---|---|
| `/` | [src/pages/Landing.jsx](src/pages/Landing.jsx) | Public landing page, product pitch, and CTA entry point. |
| `/demo` | [src/pages/Dashboard.jsx](src/pages/Dashboard.jsx) | Main live monitoring dashboard with charts, decision panels, and alerts. |
| `/technician` | [src/pages/Technician.jsx](src/pages/Technician.jsx) | Technician workflow for reviewing and resolving incidents. |
| `/logs` | [src/pages/Logs.jsx](src/pages/Logs.jsx) | Event log viewer with filters, counts, sorting, and CSV export. |
| `/about` | [src/pages/About.jsx](src/pages/About.jsx) | Project narrative, technology stack, timeline, team, and contact area. |

### Routing Characteristics
- Routes are declared directly in [src/App.jsx](src/App.jsx).
- There is no nested route hierarchy.
- There are no dynamic parameters, protected routes, or route guards.
- Navigation is performed with React Router `Link` elements and route changes.

## 4. Page Breakdown

### Landing Page
File: [src/pages/Landing.jsx](src/pages/Landing.jsx)

#### UI Sections
- Hero section with title, subtitle, CTA buttons, and animated badges.
- “How It Works” pipeline section.
- Core features grid.
- Business impact metrics section.
- Final call-to-action section.

#### Components and Helpers Used
- Local `Section` wrapper helper.
- React Router `Link`.
- Framer Motion animations.
- Lucide icons.

#### Data Displayed
- Static product copy.
- Five-step conceptual processing flow.
- Feature cards and impact cards.
- Marketing metrics such as accuracy, latency, and uptime.

#### User Actions
- Navigate to `/demo` using multiple CTA buttons.
- Scroll through anchored content sections.

### Dashboard Page
File: [src/pages/Dashboard.jsx](src/pages/Dashboard.jsx)

#### UI Sections
- Top status/control bar.
- Left AI intelligence panel.
- Center acoustic waveform chart and digital twin.
- Right AI agent decision panel.
- Bottom event timeline.
- Critical alert modal overlay.

#### Components Used
- [Navbar.jsx](src/components/Navbar.jsx)
- [LiveWaveformGraph.jsx](src/components/LiveWaveformGraph.jsx)
- [AIIntelligencePanel.jsx](src/components/AIIntelligencePanel.jsx)
- [AIAgentPanel.jsx](src/components/AIAgentPanel.jsx)
- [DigitalTwin.jsx](src/components/DigitalTwin.jsx)
- [EventTicker.jsx](src/components/EventTicker.jsx)
- [CriticalAlertModal.jsx](src/components/CriticalAlertModal.jsx)

#### Data Displayed
- Demo listening state.
- Machine location label.
- Live waveform and anomaly score.
- Prediction type, confidence, and risk level.
- Decision text and recommendation.
- Pattern detection strings.
- Event timeline entries.

#### User Actions
- Start simulation.
- Stop simulation.
- Reset simulation.
- Toggle demo/live mode in navbar.
- Override operation mode via AI agent panel.
- Dismiss critical alert modal.

### Technician Page
File: [src/pages/Technician.jsx](src/pages/Technician.jsx)

#### UI Sections
- Header with risk state badge.
- Machine info cards.
- Issue details summary card.
- AI suggestion card.
- Signal snapshot chart.
- Technician action buttons.
- Notes textarea.

#### Components Used
- Recharts `AreaChart` and supporting primitives.
- Framer Motion.
- Lucide icons.

#### Data Displayed
- Machine ID, location, incident time, operator.
- Current defect type and confidence.
- Current risk level and score.
- AI recommendation text.
- Live waveform slice as a compact chart.

#### User Actions
- Mark inspection done.
- Restart machine.
- Escalate issue.
- Type technician notes.
- Submit notes button exists, but no submission handler is implemented.

### Logs Page
File: [src/pages/Logs.jsx](src/pages/Logs.jsx)

#### UI Sections
- Page header and controls.
- Summary cards for total, normal, warning, and critical events.
- Filter chips.
- Sort toggle.
- Event table.

#### Components Used
- Framer Motion.
- Lucide icons.
- Local table and badge rendering.

#### Data Displayed
- Aggregate event counts.
- Filtered event rows.
- Score bars per event.
- Action labels and status indicators.

#### User Actions
- Toggle newest-first and oldest-first sorting.
- Filter by All, Normal, Warning, or Critical.
- Export current event data to CSV locally in the browser.

### About Page
File: [src/pages/About.jsx](src/pages/About.jsx)

#### UI Sections
- Hero banner.
- Problem statement cards.
- Technology stack section.
- Development timeline.
- Team cards.
- Contact section.

#### Components Used
- React Router `Link`.
- Framer Motion.
- Lucide icons.

#### Data Displayed
- Project narrative and value proposition.
- Stack summary by category.
- Build phases and team members.

#### User Actions
- Navigate to `/demo`.
- Click GitHub, email, and contact-related buttons, which are currently presentational.

## 5. Components Map

### Global and Shared Components

| Component | File | Purpose |
|---|---|---|
| `Navbar` | [src/components/Navbar.jsx](src/components/Navbar.jsx) | Global navigation, mode badge, demo toggle, and mobile menu. |
| `LiveWaveformGraph` | [src/components/LiveWaveformGraph.jsx](src/components/LiveWaveformGraph.jsx) | Real-time acoustic waveform chart and anomaly score bar. |
| `AIIntelligencePanel` | [src/components/AIIntelligencePanel.jsx](src/components/AIIntelligencePanel.jsx) | Prediction, risk level, score gauge, and pattern detection. |
| `AIAgentPanel` | [src/components/AIAgentPanel.jsx](src/components/AIAgentPanel.jsx) | Decision engine output, recommendation, agent status, and mode override. |
| `DigitalTwin` | [src/components/DigitalTwin.jsx](src/components/DigitalTwin.jsx) | Animated machine twin and derived metrics. |
| `EventTicker` | [src/components/EventTicker.jsx](src/components/EventTicker.jsx) | Event timeline with auto-scroll. |
| `CriticalAlertModal` | [src/components/CriticalAlertModal.jsx](src/components/CriticalAlertModal.jsx) | Modal overlay for critical anomaly alerts. |

### Component Hierarchy
- [src/main.jsx](src/main.jsx) mounts [src/App.jsx](src/App.jsx).
- [src/App.jsx](src/App.jsx) wraps everything in `SimulationProvider` and renders `Navbar` plus the active route.
- `/demo` renders the dashboard composition of analytic panels.
- All analytics components consume the same shared simulation context.

### Props Usage
- Most reusable components accept no props.
- Shared state is consumed through `useSimulation()`.
- The only local reusable helper with props is `Section` in [src/pages/Landing.jsx](src/pages/Landing.jsx).

## 6. State Management

### Global State
Managed in [src/context/SimulationContext.jsx](src/context/SimulationContext.jsx).

State values:
- `demoActive`
- `mode`
- `waveform`
- `score`
- `prediction`
- `riskLevel`
- `decision`
- `recommendation`
- `agentStatus`
- `patterns`
- `events`
- `showCriticalAlert`
- `twinState`
- `isListening`

### Local State
Used only for UI-only concerns:
- Navbar mobile menu open/closed.
- Technician resolved/action/notes.
- Logs filter and sort order.
- Landing section view tracking is handled via refs and in-view detection.

### State Model
- The simulation context is the single source of truth for all “live” operational data.
- Data is derived and broadcast to multiple components through context.
- There is no Redux, no Zustand, and no external global store.

## 7. Data Flow Diagram

```text
User action
  -> local UI state change or demo toggle
  -> SimulationContext tick loop starts or stops
  -> synthetic waveform + score + risk + decision are computed
  -> prediction, event list, patterns, and twin state update
  -> subscribed panels re-render
  -> charts, badges, modal, and logs reflect the new state
```

### Important Flow Notes
- The dashboard is reactive, not server-fed.
- The same event array powers the dashboard timeline and logs page.
- The technician page reads the same shared score, prediction, and recommendation state.
- The “export CSV” flow is local file generation, not a backend export.

## 8. API Mapping Table

### Actual Source Code
No backend API calls were found in the current frontend source tree.

| Type | Evidence | Status |
|---|---|---|
| `fetch` | None found | Not implemented |
| `axios` | None found | Not implemented |
| WebSocket | None found | Not implemented |
| EventSource | None found | Not implemented |
| Auth tokens / session storage | None found | Not implemented |

### Documented but Unused in Code
The README mentions planned endpoints such as:
- `POST /predict`
- `GET /events`
- `POST /decision`

These are documented only and are not connected in the current frontend.

### Local-Only Browser API Usage
- [src/pages/Logs.jsx](src/pages/Logs.jsx) uses `Blob`, `URL.createObjectURL`, and a temporary anchor element to download CSV data.

## 9. Forms and Inputs

### Present Inputs
- Technician notes textarea in [src/pages/Technician.jsx](src/pages/Technician.jsx).
- Demo control buttons in the navbar and dashboard.
- Mode override buttons in [src/components/AIAgentPanel.jsx](src/components/AIAgentPanel.jsx).
- Filter and sort buttons in [src/pages/Logs.jsx](src/pages/Logs.jsx).

### Validation
- No formal input validation exists.
- No form library exists.
- The notes field is controlled, but its submission button has no handler.

### Submission Flow
- No network submission flow is implemented for any input.
- The logs export is the only output-producing action, and it is browser-local.

## 10. Dashboard and Visualization

### Charts and Graphs
- [src/components/LiveWaveformGraph.jsx](src/components/LiveWaveformGraph.jsx): Recharts AreaChart with threshold reference lines.
- [src/pages/Technician.jsx](src/pages/Technician.jsx): Recharts AreaChart for the signal snapshot.

### Visualization Patterns
- Waveform line/area charts.
- Horizontal progress bars.
- Segmented score gauge.
- Animated machine twin rings and rotor.
- Event table with compact indicators.
- Animated modal alert.

### Libraries Used
- Recharts
- Framer Motion
- Lucide React

## 11. Authentication

- No authentication system exists.
- No login, signup, user profile, token storage, or protected route logic exists.
- There is no token handling in local storage, cookies, or context.

## 12. Styling System

### Styling Stack
- Tailwind CSS v4 is configured and imported through [src/index.css](src/index.css).
- The app uses extensive inline styles for layout, gradients, borders, and live visual effects.
- Custom utility classes in [src/index.css](src/index.css) provide glow, panel, badge, and button styles.

### Theme Characteristics
- Dark industrial UI.
- Neon accent palette.
- Glass-like panels with subtle blur.
- Monospace labels for telemetry and system state.
- Animated glow and pulse effects.

### Fonts
- Inter for general UI.
- JetBrains Mono for telemetry, labels, buttons, and status text.

## 13. Dependencies

| Package | Purpose |
|---|---|
| `react` | UI framework |
| `react-dom` | DOM renderer |
| `react-router-dom` | Client-side navigation |
| `framer-motion` | Motion and animation |
| `recharts` | Data visualization |
| `lucide-react` | Icon set |
| `vite` | Dev server and build tool |
| `@vitejs/plugin-react` | React integration for Vite |
| `tailwindcss` | Utility CSS support |
| `@tailwindcss/vite` | Tailwind Vite plugin |
| `postcss` / `autoprefixer` | CSS processing |
| `typescript` | Tooling dependency only; source remains JSX |

## 14. Critical Integration Points

### Highest Priority Backend Touchpoints
1. Replace the simulation engine in [src/context/SimulationContext.jsx](src/context/SimulationContext.jsx) with real telemetry and inference data.
2. Connect the dashboard control buttons to a backend session/start-stop mechanism.
3. Replace the synthetic event array with persisted events or a live stream.
4. Wire technician actions to backend incident state.
5. Persist technician notes if that workflow is required.

### Components Most Dependent on Backend Data
- [src/components/LiveWaveformGraph.jsx](src/components/LiveWaveformGraph.jsx)
- [src/components/AIIntelligencePanel.jsx](src/components/AIIntelligencePanel.jsx)
- [src/components/AIAgentPanel.jsx](src/components/AIAgentPanel.jsx)
- [src/components/DigitalTwin.jsx](src/components/DigitalTwin.jsx)
- [src/components/EventTicker.jsx](src/components/EventTicker.jsx)
- [src/pages/Technician.jsx](src/pages/Technician.jsx)
- [src/pages/Logs.jsx](src/pages/Logs.jsx)

### Static / Mock Content
- Landing page narrative and metrics.
- About page team and timeline.
- Machine location, operator name, and incident labels on Technician page.
- All anomaly and decision values inside the simulation context.

## 15. Risks and Missing Parts

- No backend integration is implemented yet.
- No persistence exists for events, notes, or technician actions.
- No auth or access control exists.
- No error handling exists for API failure scenarios because no API is present.
- The simulation context currently owns both data generation and business-state transitions.
- Some CTA buttons are decorative and do not currently perform navigation or external actions.

## 16. Structural Summary

This frontend is a polished, fully client-side industrial demo shell built around a single simulation context. The architecture is good for presentation and interaction, but it is not yet wired to a backend. The cleanest integration seam is the simulation context, because it already centralizes the live signals, predictions, events, and decision state that the UI consumes.

## 17. Backend API Contract

This contract is inferred from the current frontend behavior and the documented README intent. It is not implemented in the source yet.

### 17.1 Core Data Models

#### Prediction Response
```json
{
  "defect": "Bearing Failure",
  "confidence": 94,
  "rawScore": 0.82,
  "riskLevel": "CRITICAL",
  "decision": "Stop Machine",
  "recommendation": "Critical anomaly detected. Machine stopped. Technician assigned.",
  "agentStatus": "HUMAN REQUIRED"
}
```

#### Waveform Payload
```json
{
  "timestamp": "2026-04-17T10:15:30.120Z",
  "machineId": "CNC-LATHE-012",
  "samples": [0.12, -0.03, 0.44, 0.08],
  "sampleRate": 44100,
  "windowSize": 80
}
```

#### Event Record
```json
{
  "time": "23:31:02",
  "score": 0.732,
  "status": "Critical",
  "action": "Machine Stopped",
  "machineId": "CNC-LATHE-012",
  "source": "acoustic-model"
}
```

### 17.2 Proposed Endpoints

| Endpoint | Method | Purpose | Request Body | Response Body |
|---|---|---|---|---|
| `/api/session/start` | POST | Start a live monitoring session | `{ "machineId": string }` | `{ "status": "started", "sessionId": string }` |
| `/api/session/stop` | POST | Stop a monitoring session | `{ "sessionId": string }` | `{ "status": "stopped" }` |
| `/api/telemetry` | POST | Submit waveform or signal window | Waveform payload | `{ "status": "ok" }` |
| `/api/predict` | POST | Run acoustic inference | `{ "machineId": string, "samples": number[] }` | Prediction response |
| `/api/events` | GET | Fetch event history | Query params such as `machineId`, `limit`, `status` | `{ "events": EventRecord[] }` |
| `/api/decision` | POST | Persist or retrieve AI decision output | `{ "rawScore": number, "riskLevel": string }` | Prediction response subset or decision record |
| `/api/technician/action` | POST | Record technician workflow action | `{ "machineId": string, "action": string, "notes"?: string }` | `{ "status": "recorded" }` |
| `/api/technician/notes` | POST | Save freeform notes | `{ "machineId": string, "notes": string }` | `{ "status": "saved" }` |
| `/api/health` | GET | Service readiness check | None | `{ "status": "ok" }` |

### 17.3 Expected Flow by Endpoint

- `/api/session/start` and `/api/session/stop` should drive the demo/live acquisition state currently controlled by `demoActive`.
- `/api/telemetry` should replace local waveform generation and feed a chart-friendly sample window.
- `/api/predict` should replace the current score-to-defect heuristic inside [src/context/SimulationContext.jsx](src/context/SimulationContext.jsx).
- `/api/events` should populate the dashboard ticker and logs table.
- `/api/technician/action` and `/api/technician/notes` should persist operator responses from the Technician page.

## 18. Component and State Diagram

```text
[App]
  -> [SimulationProvider]
      -> global state: demoActive, mode, waveform, score, prediction, riskLevel,
         decision, recommendation, agentStatus, patterns, events, showCriticalAlert,
         twinState, isListening
      -> [Navbar]
      -> Route switch
         -> [Landing]
         -> [Dashboard]
              -> [AIIntelligencePanel]
              -> [LiveWaveformGraph]
              -> [DigitalTwin]
              -> [AIAgentPanel]
              -> [EventTicker]
              -> [CriticalAlertModal]
         -> [Technician]
         -> [Logs]
         -> [About]
```

### State Ownership Map

| State | Owner | Consumers | Notes |
|---|---|---|---|
| `demoActive` | SimulationContext | Navbar, Dashboard | Master on/off control for live simulation. |
| `mode` | SimulationContext | Navbar, AIAgentPanel, Dashboard | Operation mode badge and override state. |
| `waveform` | SimulationContext | LiveWaveformGraph, Technician | Core acoustic data buffer. |
| `score` | SimulationContext | LiveWaveformGraph, AIIntelligencePanel, DigitalTwin, Technician | Derived anomaly score. |
| `prediction` | SimulationContext | AIIntelligencePanel, Technician | Defect classification and confidence. |
| `riskLevel` | SimulationContext | AIIntelligencePanel, Technician, Dashboard | Global risk indicator. |
| `decision` | SimulationContext | AIAgentPanel | Current AI action. |
| `recommendation` | SimulationContext | AIAgentPanel, Technician | Human-readable guidance. |
| `agentStatus` | SimulationContext | AIAgentPanel | Auto/adaptive/human-required state. |
| `patterns` | SimulationContext | AIIntelligencePanel | Pattern insights list. |
| `events` | SimulationContext | EventTicker, Logs | Shared event history source. |
| `showCriticalAlert` | SimulationContext | CriticalAlertModal | Critical popup visibility. |
| `twinState` | SimulationContext | DigitalTwin | Machine visualization state. |
| `isListening` | SimulationContext | Navbar, LiveWaveformGraph, Dashboard | Acquisition/listening indicator. |

## 19. Frontend-to-Backend Integration Checklist

### Data and Session Layer
- Replace the synthetic tick loop in [src/context/SimulationContext.jsx](src/context/SimulationContext.jsx) with backend-fed telemetry.
- Define a session lifecycle so the Dashboard controls can start and stop real acquisition.
- Add a stable machine identifier source for all telemetry, events, and technician actions.

### Dashboard Wiring
- Connect waveform samples to [src/components/LiveWaveformGraph.jsx](src/components/LiveWaveformGraph.jsx).
- Connect prediction, risk, and confidence output to [src/components/AIIntelligencePanel.jsx](src/components/AIIntelligencePanel.jsx).
- Connect decision and recommendation output to [src/components/AIAgentPanel.jsx](src/components/AIAgentPanel.jsx).
- Connect machine state values to [src/components/DigitalTwin.jsx](src/components/DigitalTwin.jsx).
- Feed event history into [src/components/EventTicker.jsx](src/components/EventTicker.jsx) and [src/pages/Logs.jsx](src/pages/Logs.jsx).

### Technician Workflow
- Send inspection, restart, and escalation actions from [src/pages/Technician.jsx](src/pages/Technician.jsx) to the backend.
- Persist notes entered in the Technician page.
- Return a resolved state or action acknowledgement that can be shown in the UI.

### Logs and Export
- Replace local-only event CSV generation with API-backed retrieval if server persistence is required.
- Keep the current browser CSV export as an offline fallback if desired.

### Alerting and Risk
- Map backend risk thresholds to the current `NORMAL`, `ELEVATED`, and `CRITICAL` UI states.
- Trigger critical alert visibility from backend decision output rather than only local heuristics.

### Static Content Boundary
- Leave Landing and About content mostly static unless product metadata needs to come from backend configuration.

### Verification Steps
- Verify that the dashboard renders correctly when the backend is unavailable.
- Verify event ordering and scoring consistency across Dashboard, Logs, and Technician views.
- Verify that start, stop, reset, and technician actions produce deterministic backend state changes.
- Verify that the alert modal only opens for the intended critical conditions.
