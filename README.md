# SparksDream - Mentor Scheduling App

A React Native application for scheduling 1-on-1 mentor sessions with robust timezone support and conflict resolution handling.

## 🚀 Features

### 1. 🌎 Timezone-Aware Scheduling
*   **Mentor-Centric Logic**: Availability is defined in the mentor's local timezone (e.g., `Asia/Kolkata` or `America/Sao_Paulo`) and correctly projected to the mentee's local time.
*   **Precision**: Uses `Intl.DateTimeFormat` to handle complex timezone offsets (e.g., 30-minute offsets like IST) accurately.
*   **15-Minute granularity**: Internally scans time in 15-minute increments to ensure no valid slots are missed due to timezone shifts.

### 2. 📅 Dynamic Weekly Schedule
*   **Interactive Calendar**: Browse availability week-by-week using "Previous" and "Next" navigation.
*   **Smart Defaults**: Automatically aligns to the Mock Data period (Jan 2025) for testing ease.
*   **Dynamic UI**: Date pills and headers update instantly as you navigate weeks.

### 3. 🛡️ Conflict Detection & Resolution
*   **Real-time Validation**: Simulates a backend check (`submitBookingRequest`) that validates slots against a database.
*   **Conflict Handling**: Users are guided to a "Reschedule" screen if their selected slot overlaps with an existing booking or becomes unavailable.
*   **Testable Scenarios**: 
    *   **Deterministic Trap**: Booking **Wednesday at 10:00 AM** always triggers a "Mentor became unavailable" conflict.
    *   **Database Conflict**: You can attempt to book slots that are technically taken (e.g., Mentor 2 on Jan 21) to experience the full conflict resolution flow.

## 🛠️ Tech Stack

*   **Framework**: React Native (0.83.1)
*   **Language**: TypeScript
*   **State Management**: Redux Toolkit
*   **Navigation**: Custom State-based Navigation (RootScreen)
*   **Styling**: StyleSheet (Vanilla)

## 📂 Project Structure

```
src/
├── app/            # Redux store configuration
├── components/     # Reusable UI components (MentorCard, Icon)
├── data/           # Mock Database (users, bookings, availability)
├── domain/         # Core Business Logic
│   ├── availability/ # Slot derivation, timezone logic
│   ├── booking/      # Conflict detection rules
│   └── user/         # User types
├── screens/        # Application Screens
│   ├── AvailabilityScreen.tsx  # Main booking grid
│   ├── ConfirmationScreen.tsx  # Success/Loading state
│   ├── ReScheduleScreen.tsx    # Conflict resolution
│   └── ScheduleRootScreen.tsx  # Navigation controller
├── store/          # Redux Slices, Thunks, and Selectors
└── utils/          # Date and Timezone utilities
```

## 🧪 How to Test

1.  **Run the App**:
    ```bash
    npm start
    npm run android # or ios
    ```

2.  **Test Booking**:
    *   Navigate to **Jan 8, 2025 (Wednesday)**.
    *   Select the **10:00 AM** slot.
    *   Click "Confirm Booking".
    *   Observation: You will see a "Checking Availability..." loader, followed by the **Reschedule Screen** due to the simulated conflict.

3.  **Test Timezones**:
    *   Switch between mentors with different timezones.
    *   Observe how slots shift (e.g., a 9 AM slot in Brazil appearing in the evening for an IST user).

4.  **Test Navigation**:
    *   Use the `<` and `>` arrows in the "Week of..." header to browse future/past weeks.

## 📝 Notes
*   **Mock Data**: The app is currently hardwired to showcase the "Week of Jan 6, 2025" logic to align with the provided static dataset.
*   **Conflict Simulation**: The frontend intentionally allows viewing "Booked" slots to facilitate testing the Backend Conflict Rejection flow.
