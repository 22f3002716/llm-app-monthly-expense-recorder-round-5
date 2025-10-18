document.addEventListener('DOMContentLoaded', () => {
    const expenseForm = document.getElementById('expense-form');
    const dateInput = document.getElementById('date');
    const categoryInput = document.getElementById('category');
    const amountInput = document.getElementById('amount');
    const descriptionInput = document.getElementById('description');
    const expenseList = document.getElementById('expense-list');
    const trendChart = document.getElementById('trend-chart');
    const clearDataBtn = document.getElementById('clear-data-btn');

    const LOCAL_STORAGE_EXPENSES_KEY = 'expenses';
    const LOCAL_STORAGE_TREND_KEY = 'previous_totals';

    let expenses = [];
    let trendData = [];

    // Default trend data as per brief
    const defaultTrendData = [
        { "month": "2025-08", "total": 1500},
        { "month": "2025-09", "total": 1250},
        { "month": "2025-10", "total": 1700}
    ];

    // Load data from LocalStorage
    const loadData = () => {
        const storedExpenses = localStorage.getItem(LOCAL_STORAGE_EXPENSES_KEY);
        if (storedExpenses) {
            expenses = JSON.parse(storedExpenses);
        } else {
            expenses = [];
        }

        const storedTrendData = localStorage.getItem(LOCAL_STORAGE_TREND_KEY);
        if (storedTrendData) {
            trendData = JSON.parse(storedTrendData);
        } else {
            trendData = defaultTrendData;
            // Optionally save default trend data to LS if it wasn't there
            localStorage.setItem(LOCAL_STORAGE_TREND_KEY, JSON.stringify(defaultTrendData));
        }
    };

    // Save expenses to LocalStorage
    const saveExpenses = () => {
        localStorage.setItem(LOCAL_STORAGE_EXPENSES_KEY, JSON.stringify(expenses));
    };

    // Render expenses list
    const renderExpenses = () => {
        expenseList.innerHTML = ''; // Clear current list
        if (expenses.length === 0) {
            const li = document.createElement('li');
            li.textContent = 'No expenses recorded yet.';
            expenseList.appendChild(li);
            return;
        }

        expenses.forEach((expense, index) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <div class="expense-details">
                    <strong>Date:</strong> ${expense.date} | 
                    <strong>Category:</strong> ${expense.category} | 
                    <strong>Amount:</strong> $${expense.amount.toFixed(2)} | 
                    <strong>Description:</strong> ${expense.description || 'N/A'}
                </div>
                <button data-index="${index}">Delete</button>
            `;
            expenseList.appendChild(li);
        });

        // Add event listeners for delete buttons
        expenseList.querySelectorAll('li button').forEach(button => {
            button.addEventListener('click', (event) => {
                const index = parseInt(event.target.dataset.index);
                deleteExpense(index);
            });
        });
    };

    // Add new expense
    expenseForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const date = dateInput.value;
        const category = categoryInput.value.trim();
        const amount = parseFloat(amountInput.value);
        const description = descriptionInput.value.trim();

        if (!date || !category || isNaN(amount) || amount <= 0) {
            alert('Please fill in all required fields with valid data.');
            return;
        }

        const newExpense = {
            date,
            category,
            amount,
            description
        };

        expenses.push(newExpense);
        saveExpenses();
        renderExpenses();

        // Clear form fields
        expenseForm.reset();
        dateInput.value = ''; // Explicitly clear date input
        // Optional: Set date input to today's date after adding
        // dateInput.valueAsDate = new Date(); 
    });

    // Delete individual expense
    const deleteExpense = (index) => {
        if (confirm('Are you sure you want to delete this expense?')) {
            expenses.splice(index, 1);
            saveExpenses();
            renderExpenses();
        }
    };

    // Render Trend Chart
    const renderTrendChart = () => {
        trendChart.innerHTML = ''; // Clear previous chart

        if (trendData.length === 0) {
            trendChart.textContent = 'No trend data available.';
            return;
        }

        const maxTotal = Math.max(...trendData.map(data => data.total));
        const maxBarHeightPx = 150; // Maximum height for a bar in pixels

        trendData.forEach(data => {
            const barWrapper = document.createElement('div');
            barWrapper.className = 'trend-bar';

            const barHeight = (data.total / maxTotal) * maxBarHeightPx;
            barWrapper.style.height = `${Math.max(barHeight, 5)}px`; // Ensure min height for visibility

            const totalLabel = document.createElement('span');
            totalLabel.textContent = `$${data.total.toLocaleString()}`;
            barWrapper.appendChild(totalLabel);

            const monthLabel = document.createElement('div');
            monthLabel.className = 'month-label';
            // Format month from YYYY-MM to MMM YYYY (e.g., "2025-08" -> "Aug 2025")
            const date = new Date(data.month + '-01'); // Add '-01' for valid date parsing
            monthLabel.textContent = date.toLocaleString('en-US', { month: 'short', year: 'numeric' });
            
            barWrapper.appendChild(monthLabel);
            trendChart.appendChild(barWrapper);
        });
    };

    // Clear All Expenses button handler
    clearDataBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to delete ALL your recorded expenses? This action cannot be undone.')) {
            localStorage.removeItem(LOCAL_STORAGE_EXPENSES_KEY);
            expenses = []; // Reset the in-memory array
            renderExpenses(); // Re-render the expense list (will be empty)
            alert('All expenses have been cleared.');
        }
    });

    // Initial load and render
    loadData();
    renderExpenses();
    renderTrendChart();

    // Set default date to today for convenience
    dateInput.valueAsDate = new Date();
});
