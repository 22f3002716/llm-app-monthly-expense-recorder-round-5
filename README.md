# Expense Recorder with Trend Analysis

This is a single-page web application designed to help you record your daily expenses and visualize historical spending trends. It's a user-friendly tool for basic personal finance tracking, featuring data persistence using your browser's LocalStorage.

## Features

*   **Record Expenses**: Easily add new expenses with fields for date, category, amount, and description.
*   **Expense List**: View a clear list of all your recorded expenses.
*   **Delete Individual Expense**: Remove any specific expense from your list.
*   **Trend Analysis**: A simple bar chart visualizes your total expenses for the last three months, giving you an at-a-glance view of spending patterns.
*   **Data Persistence**: All your expenses are saved in your browser's LocalStorage, so they remain even after you close and reopen the application.
*   **Delete All Expenses**: A dedicated button to clear all recorded expenses, allowing you to start fresh.

## How to Run

To run this application, simply follow these steps:

1.  **Save the files**: Save `index.html`, `style.css`, and `script.js` into a single folder on your computer.
2.  **Open `index.html`**: Double-click the `index.html` file in your web browser (e.g., Chrome, Firefox, Edge). No web server is required as it's a client-side application.
3.  **Start Recording**: Use the form to add your expenses. They will automatically appear in the list and be saved.
4.  **View Trends**: The trend chart will display historical data. If no historical trend data is found in your LocalStorage, it will initialize with sample data (August, September, October 2025).
5.  **Clear Data**: If you wish to remove all your recorded expenses, click the "Delete All Expenses" button. Please be aware this action is irreversible.

## Technology Stack

*   **HTML5**: For the structure and content of the web page.
*   **CSS3**: For styling and visual presentation.
*   **JavaScript (ES6+)**: For all application logic, including expense management, LocalStorage interaction, and chart rendering.

## LocalStorage Usage

The application uses two keys in LocalStorage:

*   `expenses`: Stores an array of all recorded expense objects.
*   `previous_totals`: Stores an array of historical monthly totals used for the trend analysis chart. If not present, it defaults to pre-defined sample data.

## Future Enhancements (Ideas)

*   Filtering and sorting expenses.
*   Generating monthly summary reports.
*   More advanced chart types (e.g., line charts, pie charts).
*   Category-wise spending breakdown.
*   Export/Import data functionality.

Enjoy tracking your expenses!
