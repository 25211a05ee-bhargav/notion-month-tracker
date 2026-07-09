// Redirect check if user is not logged in
if (!localStorage.getItem('notion_tracker_active_user')) {
    window.location.replace('index.html');
}

// --- APPLICATION STATE & LOCALSTORAGE ACCESS ---
const todayObj = new Date();
const todayStr = todayObj.toISOString().split('T')[0]; // YYYY-MM-DD

const activeUser = localStorage.getItem('notion_tracker_active_user');
const accounts = JSON.parse(localStorage.getItem('notion_tracker_accounts')) || {};
const userData = accounts[activeUser]?.data || { logs: {}, tasks: [], weeklyTasks: [], expenses: [] };

const defaultHabits = ['💤 Sleep (7h+)', '🏋️ Workout (30m)', '📚 Reading (15m)', '💧 Hydration (3L)', '🧘 Meditate (10m)'];

let state = {
    selectedDate: todayStr,
    currentMonth: todayStr.substring(0, 7), // "YYYY-MM"
    username: activeUser,
    habits: userData.habits || defaultHabits,
    logs: userData.logs || {},
    tasks: userData.tasks || [],
    weeklyTasks: userData.weeklyTasks || [],
    expenses: userData.expenses || []
};

// --- MOCK DATA FOR JUNE (For archive testing) ---
const hasMocked = localStorage.getItem('notion_mocked_june');
if (!hasMocked && Object.keys(state.logs).length === 0) {
    state.logs = {
        "2026-06-25": { score: 4, efficiency: 8, mood: "😊 Good", sleep: true, workout: true, reading: true, hydration: true, meditate: false },
        "2026-06-26": { score: 3, efficiency: 7, mood: "😐 Okay", sleep: true, workout: false, reading: true, hydration: true, meditate: false },
        "2026-06-27": { score: 5, efficiency: 9, mood: "🌟 Great", sleep: true, workout: true, reading: true, hydration: true, meditate: true },
        "2026-06-28": { score: 2, efficiency: 5, mood: "😔 Low", sleep: false, workout: false, reading: true, hydration: true, meditate: false },
        "2026-06-29": { score: 4, efficiency: 8, mood: "😊 Good", sleep: true, workout: true, reading: true, hydration: true, meditate: false },
        "2026-06-30": { score: 5, efficiency: 10, mood: "🌟 Great", sleep: true, workout: true, reading: true, hydration: true, meditate: true }
    };
    state.tasks = [
        { id: 101, date: "2026-06-27", text: "Submit monthly report", completed: true },
        { id: 102, date: "2026-06-27", text: "Review budget sheets", completed: true },
        { id: 103, date: todayStr, text: "Define monthly priority goal", completed: false },
        { id: 104, date: todayStr, text: "Set up notion month tracker layout", completed: true }
    ];
    state.weeklyTasks = [
        { id: 301, text: "Habit formation week 1", startDate: "2026-07-01", endDate: "2026-07-07", completed: true },
        { id: 302, text: "Core features setup", startDate: "2026-07-05", endDate: "2026-07-12", completed: false }
    ];
    state.expenses = [
        { id: 201, date: "2026-06-28", desc: "Premium Web Hosting", category: "🏠 Rent & Bills", amount: 15.00, cleared: true },
        { id: 202, date: "2026-06-29", desc: "Weekly Groceries", category: "🛒 Food & Groceries", amount: 62.40, cleared: true },
        { id: 203, date: todayStr, desc: "Gym Membership", category: "🏋️ Health & Fitness", amount: 50.00, cleared: true }
    ];
    localStorage.setItem('notion_mocked_june', 'true');
    const userAccs = JSON.parse(localStorage.getItem('notion_tracker_accounts')) || {};
    if (userAccs[activeUser]) {
        userAccs[activeUser].data = {
            username: activeUser,
            habits: state.habits,
            logs: state.logs,
            tasks: state.tasks,
            weeklyTasks: state.weeklyTasks,
            expenses: state.expenses
        };
        localStorage.setItem('notion_tracker_accounts', JSON.stringify(userAccs));
    }
}

// Save helper to serialize state in active user profile
const saveState = () => {
    const activeUser = localStorage.getItem('notion_tracker_active_user');
    if (!activeUser) return;
    
    const accounts = JSON.parse(localStorage.getItem('notion_tracker_accounts')) || {};
    if (!accounts[activeUser]) {
        accounts[activeUser] = { password: '', data: {} };
    }
    accounts[activeUser].data = {
        username: activeUser,
        habits: state.habits,
        logs: state.logs,
        tasks: state.tasks,
        weeklyTasks: state.weeklyTasks,
        expenses: state.expenses
    };
    localStorage.setItem('notion_tracker_accounts', JSON.stringify(accounts));
};

// --- DOM ELEMENTS ---
const elements = {
    dashboardDatePicker: document.getElementById('dashboard-date-picker'),
    currentDayLabel: document.getElementById('current-day-label'),
    monthTitle: document.getElementById('month-title'),
    
    // Stats
    statTasks: document.getElementById('stat-tasks'),
    statStreak: document.getElementById('stat-streak'),
    statBudget: document.getElementById('stat-budget'),
    statClearedExpenses: document.getElementById('stat-cleared-expenses'),
    tasksProgress: document.getElementById('tasks-progress'),
    streakProgress: document.getElementById('streak-progress'),
    
    // Habit form elements
    habitsList: document.getElementById('habits-list'),
    customHabitInput: document.getElementById('custom-habit-input'),
    btnAddHabit: document.getElementById('btn-add-habit'),
    moodSelect: document.getElementById('mood-select'),
    efficiencySlider: document.getElementById('efficiency-slider'),
    efficiencyVal: document.getElementById('efficiency-val'),
    btnLogDay: document.getElementById('btn-log-day'),
    
    // Tasks list elements
    taskDayLabel: document.getElementById('task-day-label'),
    taskInput: document.getElementById('task-input'),
    btnAddTask: document.getElementById('btn-add-task'),
    taskList: document.getElementById('task-list'),
    taskCounter: document.getElementById('task-counter'),

    // Weekly Tasks elements
    weeklyTaskForm: document.getElementById('weekly-task-form'),
    weeklyTaskInput: document.getElementById('weekly-task-input'),
    weeklyStartDate: document.getElementById('weekly-start-date'),
    weeklyEndDate: document.getElementById('weekly-end-date'),
    weeklyTaskList: document.getElementById('weekly-task-list'),
    weeklyTaskCounter: document.getElementById('weekly-task-counter'),
    
    // Expense tracker elements
    expenseForm: document.getElementById('expense-form'),
    expenseDesc: document.getElementById('expense-desc'),
    expenseAmount: document.getElementById('expense-amount'),
    expenseCategory: document.getElementById('expense-category'),
    expenseDate: document.getElementById('expense-date'),
    expenseList: document.getElementById('expense-list'),

    // Mental Strength elements
    activeDateLabel: document.getElementById('active-date-label'),
    mentalMessage: document.getElementById('mental-message'),
    mentalIndexVal: document.getElementById('mental-index-val'),
    mentalProgress: document.getElementById('mental-progress'),
    mentalBadge: document.getElementById('mental-badge'),
    mentalTip: document.getElementById('mental-tip'),

    // Greeting elements
    displayName: document.getElementById('display-name'),
    greetingText: document.getElementById('greeting-text'),
    nameInputContainer: document.getElementById('name-input-container'),
    usernameInput: document.getElementById('username-input'),
    btnSaveName: document.getElementById('btn-save-name'),

    // Archive elements
    archiveRangeSelect: document.getElementById('archive-range-select'),
    archiveMonthSelectContainer: document.getElementById('archive-month-select-container'),
    archiveMonthSelect: document.getElementById('archive-month-select'),
    archiveAvgHabits: document.getElementById('archive-avg-habits'),
    archiveAvgEfficiency: document.getElementById('archive-avg-efficiency'),
    archiveTotalExpenses: document.getElementById('archive-total-expenses')
};

// Helper for days in a month
const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();

// --- INITIALIZE DATE PICKER & FORMAT LABELS ---
const initDatePicker = () => {
    // Set picker value to state selected date
    elements.dashboardDatePicker.value = state.selectedDate;
    updateDateDisplay();
};

const updateDateDisplay = () => {
    const selectedDateObj = new Date(state.selectedDate + 'T00:00:00'); // Prevent timezone shift
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    
    // Header labels
    elements.currentDayLabel.textContent = days[selectedDateObj.getDay()];
    elements.monthTitle.textContent = `🗓️ ${months[selectedDateObj.getMonth()]} ${selectedDateObj.getFullYear()} Focus`;
    
    // Form and Daily works labels
    const friendlyDate = `${months[selectedDateObj.getMonth()]} ${selectedDateObj.getDate()}, ${selectedDateObj.getFullYear()}`;
    elements.activeDateLabel.textContent = friendlyDate;
    elements.taskDayLabel.textContent = friendlyDate;
    
    // Default expense form date input to the selected date
    elements.expenseDate.value = state.selectedDate;
};

// Slider display updater
elements.efficiencySlider.addEventListener('input', (e) => {
    elements.efficiencyVal.textContent = e.target.value;
});

// --- CHARTS INSTANCES ---
let consistencyChartInstance = null;
let efficiencyChartInstance = null;
let archiveConsistencyChartInstance = null;
let archiveEfficiencyChartInstance = null;

const rebuildArchiveCharts = (consistencyType) => {
    if (archiveConsistencyChartInstance) archiveConsistencyChartInstance.destroy();
    if (archiveEfficiencyChartInstance) archiveEfficiencyChartInstance.destroy();
    
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";

    const chartOptions = (titleText, maxVal) => ({
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: true }, // Display legend to distinguish datasets during comparison
            title: { display: true, text: titleText, color: '#f8fafc', font: { size: 12, weight: '600' } }
        },
        scales: {
            y: { min: 0, max: maxVal, ticks: { stepSize: maxVal === 100 ? 20 : 2 }, grid: { color: 'rgba(255, 255, 255, 0.05)' } },
            x: { grid: { display: false } }
        }
    });

    const ctxArcConsistency = document.getElementById('archiveConsistencyChart').getContext('2d');
    archiveConsistencyChartInstance = new Chart(ctxArcConsistency, {
        type: consistencyType,
        data: { labels: [], datasets: [] },
        options: chartOptions('Archive Consistency Graph (%)', 100)
    });

    const ctxArcEfficiency = document.getElementById('archiveEfficiencyChart').getContext('2d');
    archiveEfficiencyChartInstance = new Chart(ctxArcEfficiency, {
        type: 'line',
        data: { labels: [], datasets: [] },
        options: chartOptions('Archive Daily Efficiency trend (1-10)', 10)
    });
};

const initCharts = () => {
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";
    
    const chartOptions = (titleText, maxVal) => ({
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            title: { display: true, text: titleText, color: '#f8fafc', font: { size: 12, weight: '600' } }
        },
        scales: {
            y: { min: 0, max: maxVal, ticks: { stepSize: maxVal === 100 ? 20 : 2 }, grid: { color: 'rgba(255, 255, 255, 0.05)' } },
            x: { grid: { display: false } }
        }
    });

    // Main Charts
    const ctxConsistency = document.getElementById('consistencyChart').getContext('2d');
    consistencyChartInstance = new Chart(ctxConsistency, {
        type: 'bar',
        data: { labels: [], datasets: [{ label: 'Habits', data: [], backgroundColor: 'rgba(139, 92, 246, 0.65)', borderColor: '#8b5cf6', borderWidth: 1.5, borderRadius: 5 }] },
        options: chartOptions('Monthly Habit Consistency Graph (%)', 100)
    });

    const ctxEfficiency = document.getElementById('efficiencyChart').getContext('2d');
    efficiencyChartInstance = new Chart(ctxEfficiency, {
        type: 'line',
        data: { labels: [], datasets: [{ label: 'Efficiency', data: [], borderColor: '#ec4899', backgroundColor: 'rgba(236, 72, 153, 0.07)', borderWidth: 3, fill: true, tension: 0.3, pointBackgroundColor: '#ec4899', pointRadius: 3 }] },
        options: chartOptions('Monthly Daily Efficiency Trend', 10)
    });

    // Initialize Archive charts dynamically
    rebuildArchiveCharts('bar');
};

const updateCharts = () => {
    // Generate dates dynamically based on currentMonth (YYYY-MM)
    const [year, month] = state.currentMonth.split('-').map(Number);
    const daysInMonth = getDaysInMonth(year, month - 1);
    
    const labels = [];
    const consistencyData = [];
    const efficiencyData = [];
    
    for (let d = 1; d <= daysInMonth; d++) {
        labels.push(`${d}`);
        const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const log = state.logs[dateStr];
        
        if (log) {
            const habitsCount = state.habits ? state.habits.length : 5;
            const scorePercent = habitsCount > 0 ? Math.round((log.score / habitsCount) * 100) : 0;
            consistencyData.push(scorePercent);
            efficiencyData.push(log.efficiency);
        } else {
            consistencyData.push(0);
            efficiencyData.push(null);
        }
    }
    
    consistencyChartInstance.data.labels = labels;
    consistencyChartInstance.data.datasets[0].data = consistencyData;
    consistencyChartInstance.update();
    
    efficiencyChartInstance.data.labels = labels;
    efficiencyChartInstance.data.datasets[0].data = efficiencyData;
    efficiencyChartInstance.update();
};


// --- MENTAL STRENGTH & CONFIDENCE BOOSTER LOGIC ---
const dailyConfidenceBoosters = [
    "Day 1: A journey of a thousand miles begins with a single step. Focus on today's inputs, not the final destination.",
    "Day 2: Consistency is quiet, but it is the loudest engine of success. Trust the daily habits you are building.",
    "Day 3: Self-discipline is the highest form of self-love. Saying 'no' to distractions means saying 'yes' to your future.",
    "Day 4: Your energy flows where your attention goes. Direct it toward your priorities and watch them grow.",
    "Day 5: Confidence is built through keeping promises to yourself. Small wins today build mountain-high self-esteem.",
    "Day 6: Do not wait for motivation; design discipline. Motivation gets you started, but habits keep you going.",
    "Day 7: Acknowledge your weekly progress. Celebrate showing up, even on days when your energy was low.",
    "Day 8: Focus on control. You cannot control external events, but you can control your effort and your attitude.",
    "Day 9: Comfort is the enemy of progress. Be willing to feel a little uncomfortable today to grow tomorrow.",
    "Day 10: One third of the way there! Consistency is not about perfection, it's about staying committed over time.",
    "Day 11: Mental toughness is doing what needs to be done, even when you don't feel like doing it.",
    "Day 12: Protect your peace. Limit distractions and clear your mind before diving into high-impact work.",
    "Day 13: Efficiency is doing things right; effectiveness is doing the right things. Align your daily works today.",
    "Day 14: You are stronger than your excuses. If you stumble, reset immediately. The next hour is a new start.",
    "Day 15: Halfway point! Look back at how far you've come. Your mind is adapting and becoming more resilient.",
    "Day 16: Rome was not built in a day, but they were laying bricks every hour. Lay your bricks with pride today.",
    "Day 17: Build focus blocks. 45 minutes of uninterrupted work is worth 3 hours of distracted multitasking.",
    "Day 18: Rest is part of the process, not a reward. Ensure you are getting adequate sleep to recharge your mind.",
    "Day 19: Keep your goals visible. When you know *why* you are working, the *how* becomes much easier.",
    "Day 20: Confidence is not 'they will like me', confidence is 'I will be fine if they don't'. Trust your inner power.",
    "Day 21: Three weeks in. These habits are no longer tasks; they are becoming part of who you are.",
    "Day 22: Negative thoughts are just suggestions, not commands. Acknowledge them, then choose focus anyway.",
    "Day 23: Track your spending, protect your assets. Financial discipline is a cornerstone of mental freedom.",
    "Day 24: Don't compare your Day 24 with someone else's Day 100. Your only competitor is the person you were yesterday.",
    "Day 25: You are entering the home stretch. Re-ignite your focus and finish this week with high efficiency.",
    "Day 26: Simplicity clears the mind. Simplify your tasks today to focus only on what truly moves the needle.",
    "Day 27: The mind is a muscle. Every time you push through a tough task, you make it stronger.",
    "Day 28: Look at your consistency graphs. Let the visual data prove to you that you are capable of commitment.",
    "Day 29: One day left. Give today everything you've got so you can celebrate a complete month of efforts tomorrow.",
    "Day 30: Victory lap! You set a goal, logged your details, and built consistency. You are now a stronger version of yourself."
];

const updateMentalMessage = () => {
    // Determine day number (1 to 31) from selectedDate
    const dayNum = new Date(state.selectedDate + 'T00:00:00').getDate();
    const idx = Math.min(dayNum, 30) - 1;
    const msg = dailyConfidenceBoosters[idx] || "Stay focused, stay consistent, keep building!";
    const cleanMsg = msg.substring(msg.indexOf(':') + 2);
    elements.mentalMessage.textContent = `"${cleanMsg}"`;
};

// Initialize Datepicker Event Listener
const initDatePickerListener = () => {
    elements.dashboardDatePicker.addEventListener('change', (e) => {
        const val = e.target.value;
        if (!val) return;
        
        state.selectedDate = val;
        state.currentMonth = val.substring(0, 7);
        
        updateDateDisplay();
        updateMentalMessage();
        loadSelectedDateData();
        renderTasks();
        renderWeeklyTasks(); // Reload weekly tasks when month changes
        renderExpenses();
        updateCharts();
        updateStats();
    });
};

// --- DYNAMIC HABITS RENDERING & MANAGEMENT ---
const renderHabits = () => {
    elements.habitsList.innerHTML = '';
    
    const log = state.logs[state.selectedDate];
    const logHabits = log ? (log.habits || getHabitsForLog(log)) : {};
    
    state.habits.forEach((habit, idx) => {
        const isChecked = logHabits[habit] || false;
        
        const label = document.createElement('label');
        label.className = 'habit-item';
        label.innerHTML = `
            <div class="habit-item-left">
                <input type="checkbox" id="habit-${idx}" data-habit="${habit}" ${isChecked ? 'checked' : ''}>
                <span class="custom-checkbox"></span>
                <span class="habit-name">${habit}</span>
            </div>
            <button type="button" class="habit-item-delete" onclick="deleteHabit(${idx})" title="Delete habit"><i class="fa-solid fa-trash-can"></i></button>
        `;
        
        // Add real-time event listener to update index immediately when clicked
        label.querySelector('input[type="checkbox"]').addEventListener('change', updateMentalStrengthIndex);
        
        elements.habitsList.appendChild(label);
    });
    
    updateMentalStrengthIndex();
};

const getHabitsForLog = (log) => {
    if (!log) return {};
    if (log.habits) return log.habits;
    // Fallback for old format
    return {
        '💤 Sleep (7h+)': log.sleep || false,
        '🏋️ Workout (30m)': log.workout || false,
        '📚 Reading (15m)': log.reading || false,
        '💧 Hydration (3L)': log.hydration || false,
        '🧘 Meditate (10m)': log.meditate || false
    };
};

window.deleteHabit = (index) => {
    state.habits.splice(index, 1);
    saveState();
    renderHabits();
    updateCharts();
};

elements.btnAddHabit.addEventListener('click', () => {
    const newHabit = elements.customHabitInput.value.trim();
    if (!newHabit) return;
    
    if (state.habits.includes(newHabit)) {
        alert("This habit already exists!");
        return;
    }
    
    state.habits.push(newHabit);
    saveState();
    renderHabits();
    
    elements.customHabitInput.value = '';
});

elements.customHabitInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        elements.btnAddHabit.click();
    }
});

const loadSelectedDateData = () => {
    renderHabits(); // Dynamically generates checkboxes
    
    const log = state.logs[state.selectedDate];
    if (log) {
        elements.moodSelect.value = log.mood || "😊 Good";
        elements.efficiencySlider.value = log.efficiency || 8;
        elements.efficiencyVal.textContent = log.efficiency || 8;
    } else {
        elements.moodSelect.value = "😊 Good";
        elements.efficiencySlider.value = 5;
        elements.efficiencyVal.textContent = 5;
    }
    
    updateMentalStrengthIndex();
};

const updateMentalStrengthIndex = () => {
    const checkboxes = elements.habitsList.querySelectorAll('input[type="checkbox"]');
    let checkedCount = 0;
    checkboxes.forEach(cb => {
        if (cb.checked) checkedCount++;
    });
    
    const totalHabits = state.habits.length;
    const habitsContribution = totalHabits > 0 ? (checkedCount / totalHabits) * 50 : 0;
    const efficiencyVal = parseInt(elements.efficiencySlider.value);
    const efficiencyContribution = (efficiencyVal / 10) * 50;
    
    const index = Math.round(habitsContribution + efficiencyContribution);
    elements.mentalIndexVal.textContent = `${index}%`;
    elements.mentalProgress.style.width = `${index}%`;
    
    let badgeText = "Resting State";
    let tip = "Take it slow, a small step is still progress.";
    let color = "var(--text-secondary)";
    let bg = "rgba(148, 163, 184, 0.15)";
    let border = "1px solid rgba(148, 163, 184, 0.25)";
    
    if (index >= 40 && index < 70) {
        badgeText = "Building State";
        tip = "You are active! Keep adding bricks to your discipline.";
        color = "var(--accent-cyan)";
        bg = "rgba(6, 182, 212, 0.15)";
        border = "1px solid rgba(6, 182, 212, 0.25)";
    } else if (index >= 70 && index < 90) {
        badgeText = "Flow State";
        tip = "Strong focus. Keep this rhythm going!";
        color = "var(--accent-purple)";
        bg = "rgba(139, 92, 246, 0.15)";
        border = "1px solid rgba(139, 92, 246, 0.25)";
    } else if (index >= 90) {
        badgeText = "Peak Unstoppable";
        tip = "Peak confidence. Go out and conquer your day!";
        color = "var(--accent-pink)";
        bg = "rgba(236, 72, 153, 0.15)";
        border = "1px solid rgba(236, 72, 153, 0.25)";
    }
    
    elements.mentalBadge.textContent = badgeText;
    elements.mentalBadge.style.color = color;
    elements.mentalBadge.style.background = bg;
    elements.mentalBadge.style.border = border;
    elements.mentalTip.textContent = tip;
};

elements.efficiencySlider.addEventListener('input', updateMentalStrengthIndex);

// --- SAVE LOG FOR THE SELECTED DATE ---
elements.btnLogDay.addEventListener('click', () => {
    let score = 0;
    const habitsMapping = {};
    const checkboxes = elements.habitsList.querySelectorAll('input[type="checkbox"]');
    
    checkboxes.forEach(cb => {
        const habitName = cb.getAttribute('data-habit');
        const checked = cb.checked;
        habitsMapping[habitName] = checked;
        if (checked) score++;
    });
    
    const efficiency = parseInt(elements.efficiencySlider.value);
    const mood = elements.moodSelect.value;
    
    // Save to state with dynamic habits dictionary structure
    state.logs[state.selectedDate] = { 
        score, 
        efficiency, 
        mood, 
        habits: habitsMapping 
    };
    
    saveState();
    updateCharts();
    updateStats();
    populateArchiveMonths();
    
    // Success feedback
    elements.btnLogDay.innerHTML = `<i class="fa-solid fa-circle-check"></i> Log Saved!`;
    elements.btnLogDay.style.background = 'var(--success-grad)';
    setTimeout(() => {
        elements.btnLogDay.innerHTML = `<i class="fa-solid fa-calendar-plus"></i> Save Daily Log`;
        elements.btnLogDay.style.background = 'var(--primary-grad)';
    }, 2000);
});


// --- WEEKLY TASKS LOGIC ---
let weeklyTasksChartInstance = null;

const initWeeklyTasksChart = () => {
    const ctxWeekly = document.getElementById('weeklyTasksChart').getContext('2d');
    weeklyTasksChartInstance = new Chart(ctxWeekly, {
        type: 'bar',
        data: { labels: [], datasets: [] },
        options: {
            indexAxis: 'y', // Makes the bar chart horizontal (Gantt style)
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: true },
                title: { display: true, text: 'Weekly Task Timeline & Spans', color: '#f8fafc', font: { size: 12, weight: '600' } }
            },
            scales: {
                x: {
                    min: 1,
                    max: 31,
                    ticks: { stepSize: 2 },
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    title: { display: true, text: 'Day of Month', color: '#94a3b8' }
                },
                y: { grid: { display: false } }
            }
        }
    });
};

const renderWeeklyTasks = () => {
    elements.weeklyTaskList.innerHTML = '';
    
    // Filter weekly tasks to show for current month only
    const monthlyWeeklyTasks = state.weeklyTasks.filter(t => t.startDate.startsWith(state.currentMonth) || t.endDate.startsWith(state.currentMonth));
    let completedCount = 0;
    
    monthlyWeeklyTasks.forEach(task => {
        if (task.completed) completedCount++;
        
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        
        const startMD = task.startDate.substring(5).replace('-', '/');
        const endMD = task.endDate.substring(5).replace('-', '/');
        
        li.innerHTML = `
            <div class="task-item-left">
                <label>
                    <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleWeeklyTask(${task.id})">
                    <span class="custom-checkbox" style="border-color: var(--accent-pink);"></span>
                </label>
                <span class="task-text" onclick="toggleWeeklyTask(${task.id})">
                    ${task.text} <small style="color: var(--text-muted); font-size: 0.75rem; margin-left: 0.5rem;">(${startMD} - ${endMD})</small>
                </span>
            </div>
            <button class="btn-delete" onclick="deleteWeeklyTask(${task.id})"><i class="fa-solid fa-trash-can"></i></button>
        `;
        elements.weeklyTaskList.appendChild(li);
    });
    
    const pendingCount = monthlyWeeklyTasks.length - completedCount;
    elements.weeklyTaskCounter.textContent = `${pendingCount} left`;
    
    updateWeeklyTasksChart();
};

window.toggleWeeklyTask = (id) => {
    state.weeklyTasks = state.weeklyTasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    saveState();
    renderWeeklyTasks();
};

window.deleteWeeklyTask = (id) => {
    state.weeklyTasks = state.weeklyTasks.filter(task => task.id !== id);
    saveState();
    renderWeeklyTasks();
};

const updateWeeklyTasksChart = () => {
    if (!weeklyTasksChartInstance) return;
    
    const monthlyWeeklyTasks = state.weeklyTasks.filter(t => t.startDate.startsWith(state.currentMonth) || t.endDate.startsWith(state.currentMonth));
    
    const labels = [];
    const completedDuo = []; 
    const pendingDuo = []; 
    
    monthlyWeeklyTasks.sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
    
    const [yr, mn] = state.currentMonth.split('-').map(Number);
    const maxDays = getDaysInMonth(yr, mn - 1);
    weeklyTasksChartInstance.options.scales.x.max = maxDays; 
    
    monthlyWeeklyTasks.forEach(task => {
        labels.push(task.text);
        
        let sDay = new Date(task.startDate + 'T00:00:00').getDate();
        let eDay = new Date(task.endDate + 'T00:00:00').getDate();
        
        const taskStartMonth = task.startDate.substring(0, 7);
        const taskEndMonth = task.endDate.substring(0, 7);
        if (taskStartMonth !== state.currentMonth) sDay = 1;
        if (taskEndMonth !== state.currentMonth) eDay = maxDays;
        
        if (task.completed) {
            completedDuo.push([sDay, eDay]);
            pendingDuo.push(null);
        } else {
            pendingDuo.push([sDay, eDay]);
            completedDuo.push(null);
        }
    });
    
    weeklyTasksChartInstance.data.labels = labels;
    weeklyTasksChartInstance.data.datasets = [
        {
            label: 'Completed',
            data: completedDuo,
            backgroundColor: 'rgba(16, 185, 129, 0.7)',
            borderColor: '#10b981',
            borderWidth: 1.5,
            borderRadius: 4,
            barPercentage: 0.6
        },
        {
            label: 'In Progress',
            data: pendingDuo,
            backgroundColor: 'rgba(139, 92, 246, 0.7)',
            borderColor: '#8b5cf6',
            borderWidth: 1.5,
            borderRadius: 4,
            barPercentage: 0.6
        }
    ];
    weeklyTasksChartInstance.update();
};

elements.weeklyTaskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const text = elements.weeklyTaskInput.value.trim();
    const startDate = document.getElementById('weekly-start-date').value;
    const endDate = document.getElementById('weekly-end-date').value;
    
    if (!text || !startDate || !endDate) return;
    
    if (new Date(startDate) > new Date(endDate)) {
        alert("End Date must be after Start Date!");
        return;
    }
    
    const newWeeklyTask = {
        id: Date.now(),
        text,
        startDate,
        endDate,
        completed: false
    };
    
    state.weeklyTasks.push(newWeeklyTask);
    saveState();
    renderWeeklyTasks();
    
    elements.weeklyTaskInput.value = '';
    document.getElementById('weekly-start-date').value = state.selectedDate;
    document.getElementById('weekly-end-date').value = state.selectedDate;
});


// --- DAILY WORKS CHECKLIST ---
const renderTasks = () => {
    elements.taskList.innerHTML = '';
    
    // Filter tasks by selected date
    const dailyTasks = state.tasks.filter(t => t.date === state.selectedDate);
    let completedCount = 0;
    
    dailyTasks.forEach(task => {
        if (task.completed) completedCount++;
        
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <div class="task-item-left">
                <label>
                    <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${task.id})">
                    <span class="custom-checkbox"></span>
                </label>
                <span class="task-text" onclick="toggleTask(${task.id})">${task.text}</span>
            </div>
            <button class="btn-delete" onclick="deleteTask(${task.id})"><i class="fa-solid fa-trash-can"></i></button>
        `;
        elements.taskList.appendChild(li);
    });
    
    const pendingCount = dailyTasks.length - completedCount;
    elements.taskCounter.textContent = `${pendingCount} left`;
    updateStats();
};

window.toggleTask = (id) => {
    state.tasks = state.tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    saveState();
    renderTasks();
};

window.deleteTask = (id) => {
    state.tasks = state.tasks.filter(task => task.id !== id);
    saveState();
    renderTasks();
};

elements.btnAddTask.addEventListener('click', () => {
    const text = elements.taskInput.value.trim();
    if (!text) return;
    
    const newTask = {
        id: Date.now(),
        date: state.selectedDate, // Tie to selected date
        text,
        completed: false
    };
    
    state.tasks.push(newTask);
    saveState();
    renderTasks();
    elements.taskInput.value = '';
});

elements.taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        elements.btnAddTask.click();
    }
});


// --- EXPENSE TRACKER LOGIC ---
const renderExpenses = () => {
    elements.expenseList.innerHTML = '';
    
    // Filter expenses to show for current month only
    const monthlyExpenses = state.expenses.filter(e => e.date.startsWith(state.currentMonth));
    
    monthlyExpenses.forEach(exp => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${exp.date}</td>
            <td>${exp.desc}</td>
            <td>${exp.category}</td>
            <td>$${exp.amount.toFixed(2)}</td>
            <td>
                <label>
                    <input type="checkbox" ${exp.cleared ? 'checked' : ''} onchange="toggleExpenseCleared(${exp.id})">
                    <span class="custom-checkbox"></span>
                </label>
            </td>
            <td>
                <button class="btn-delete" onclick="deleteExpense(${exp.id})"><i class="fa-solid fa-trash-can"></i></button>
            </td>
        `;
        elements.expenseList.appendChild(tr);
    });
    
    updateStats();
};

window.toggleExpenseCleared = (id) => {
    state.expenses = state.expenses.map(exp => {
        if (exp.id === id) {
            return { ...exp, cleared: !exp.cleared };
        }
        return exp;
    });
    saveState();
    renderExpenses();
};

window.deleteExpense = (id) => {
    state.expenses = state.expenses.filter(exp => exp.id !== id);
    saveState();
    renderExpenses();
};

elements.expenseForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const desc = elements.expenseDesc.value.trim();
    const amount = parseFloat(elements.expenseAmount.value);
    const category = elements.expenseCategory.value;
    const date = elements.expenseDate.value;
    
    if (!desc || isNaN(amount)) return;
    
    const newExpense = {
        id: Date.now(),
        date,
        desc,
        category,
        amount,
        cleared: false
    };
    
    state.expenses.push(newExpense);
    saveState();
    renderExpenses();
    
    elements.expenseDesc.value = '';
    elements.expenseAmount.value = '';
    
    populateArchiveMonths();
});


// --- GLOBAL STATS UPDATE ---
const updateStats = () => {
    // Current month tasks stats
    const monthTasks = state.tasks.filter(t => t.date.startsWith(state.currentMonth));
    const completedTasksCount = monthTasks.filter(t => t.completed).length;
    
    elements.statTasks.textContent = `${completedTasksCount} / ${monthTasks.length}`;
    const taskPercent = monthTasks.length > 0 ? (completedTasksCount / monthTasks.length) * 100 : 0;
    elements.tasksProgress.style.width = `${taskPercent}%`;
    
    // Current month habits streak
    let streak = 0;
    const sortedLogs = Object.keys(state.logs)
        .filter(d => d.startsWith(state.currentMonth))
        .sort((a, b) => new Date(b) - new Date(a));
        
    const today = new Date();
    const todayStrLocal = today.toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000);
    const yesterdayStrLocal = yesterday.toISOString().split('T')[0];
    
    let hasLogTodayOrYesterday = sortedLogs.includes(todayStrLocal) || sortedLogs.includes(yesterdayStrLocal);
    
    if (hasLogTodayOrYesterday) {
        let checkDate = new Date();
        while (true) {
            const checkStr = checkDate.toISOString().split('T')[0];
            const log = state.logs[checkStr];
            if (log && log.score >= 3) {
                streak++;
                checkDate.setDate(checkDate.getDate() - 1);
            } else {
                break;
            }
        }
    }
    
    elements.statStreak.textContent = `${streak} Day${streak === 1 ? '' : 's'}`;
    const streakPercent = Math.min((streak / 7) * 100, 100);
    elements.streakProgress.style.width = `${streakPercent}%`;
    
    // Current month expenses stats
    const monthExpenses = state.expenses.filter(e => e.date.startsWith(state.currentMonth));
    const totalSpent = monthExpenses.reduce((acc, curr) => acc + curr.amount, 0);
    const clearedSpent = monthExpenses.filter(e => e.cleared).reduce((acc, curr) => acc + curr.amount, 0);
    
    elements.statBudget.textContent = `$${totalSpent.toFixed(2)}`;
    elements.statClearedExpenses.textContent = `Cleared: $${clearedSpent.toFixed(2)}`;
};


// --- MONTHLY ARCHIVES & HISTORY LOGIC ---

// Helper to get preceding month YYYY-MM
const getPrecedingMonth = (monthStr) => {
    let [yr, mn] = monthStr.split('-').map(Number);
    mn = mn - 1;
    if (mn === 0) {
        mn = 12;
        yr = yr - 1;
    }
    return `${yr}-${String(mn).padStart(2, '0')}`;
};

// Helper to get last N days dates array (YYYY-MM-DD)
const getLastNDays = (n) => {
    const dates = [];
    const today = new Date();
    for (let i = n - 1; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        dates.push(d.toISOString().split('T')[0]);
    }
    return dates;
};

// Helper to calculate statistics for a specific month YYYY-MM
const calculateMonthStats = (monthStr) => {
    const monthLogs = Object.keys(state.logs)
        .filter(d => d.startsWith(monthStr))
        .map(d => state.logs[d]);
        
    let avgHabits = '0%';
    let avgEff = '0.0';
    
    if (monthLogs.length > 0) {
        const sumHabits = monthLogs.reduce((acc, curr) => acc + curr.score, 0);
        const sumEff = monthLogs.reduce((acc, curr) => acc + curr.efficiency, 0);
        
        const habitsCount = state.habits ? state.habits.length : 5;
        const avgScore = sumHabits / monthLogs.length;
        avgHabits = habitsCount > 0 ? ((avgScore / habitsCount) * 100).toFixed(0) + '%' : '0%';
        
        avgEff = (sumEff / monthLogs.length).toFixed(1);
    }
    
    const monthExpenses = state.expenses.filter(e => e.date.startsWith(monthStr));
    const totalSpent = monthExpenses.reduce((acc, curr) => acc + curr.amount, 0);
    
    return { avgHabits, avgEff, totalSpent };
};

const populateArchiveMonths = () => {
    const monthsSet = new Set();
    monthsSet.add(state.currentMonth);
    
    Object.keys(state.logs).forEach(date => monthsSet.add(date.substring(0, 7)));
    state.tasks.forEach(task => monthsSet.add(task.date.substring(0, 7)));
    state.expenses.forEach(exp => monthsSet.add(exp.date.substring(0, 7)));
    
    const sortedMonths = Array.from(monthsSet).sort().reverse();
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    
    elements.archiveMonthSelect.innerHTML = '';
    sortedMonths.forEach(mStr => {
        const [yr, mn] = mStr.split('-');
        const name = `${monthNames[parseInt(mn) - 1]} ${yr}`;
        const opt = document.createElement('option');
        opt.value = mStr;
        opt.textContent = name;
        elements.archiveMonthSelect.appendChild(opt);
    });
};

const updateArchiveView = () => {
    const mode = elements.archiveRangeSelect.value;
    
    if (mode === 'single') {
        // Show month selector
        elements.archiveMonthSelectContainer.style.display = 'inline-flex';
        
        const monthStr = elements.archiveMonthSelect.value || state.currentMonth;
        const stats = calculateMonthStats(monthStr);
        
        elements.archiveAvgHabits.textContent = stats.avgHabits;
        elements.archiveAvgEfficiency.textContent = `${stats.avgEff} / 10`;
        elements.archiveTotalExpenses.textContent = `₹${stats.totalSpent.toFixed(2)}`;
        
        // Render single month graphs (bar type for consistency)
        rebuildArchiveCharts('bar');
        
        const [yr, mn] = monthStr.split('-');
        const daysInMonth = getDaysInMonth(parseInt(yr), parseInt(mn) - 1);
        const labels = [];
        const consistencyData = [];
        const efficiencyData = [];
        
        for (let d = 1; d <= daysInMonth; d++) {
            labels.push(`${d}`);
            const dateStr = `${yr}-${mn}-${String(d).padStart(2, '0')}`;
            const log = state.logs[dateStr];
            if (log) {
                const habitsCount = state.habits ? state.habits.length : 5;
                const scorePercent = habitsCount > 0 ? Math.round((log.score / habitsCount) * 100) : 0;
                consistencyData.push(scorePercent);
                efficiencyData.push(log.efficiency);
            } else {
                consistencyData.push(0);
                efficiencyData.push(null);
            }
        }
        
        archiveConsistencyChartInstance.data.labels = labels;
        archiveConsistencyChartInstance.data.datasets.push({
            label: 'Habits Completed',
            data: consistencyData,
            backgroundColor: 'rgba(6, 182, 212, 0.65)',
            borderColor: '#06b6d4',
            borderWidth: 1.5,
            borderRadius: 5
        });
        archiveConsistencyChartInstance.update();
        
        archiveEfficiencyChartInstance.data.labels = labels;
        archiveEfficiencyChartInstance.data.datasets.push({
            label: 'Efficiency Level',
            data: efficiencyData,
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.07)',
            borderWidth: 3,
            fill: true,
            tension: 0.3,
            pointBackgroundColor: '#10b981',
            pointRadius: 3
        });
        archiveEfficiencyChartInstance.update();
        
    } else if (mode === 'compare-last') {
        // Hide month selector
        elements.archiveMonthSelectContainer.style.display = 'none';
        
        const currMonth = state.currentMonth;
        const prevMonth = getPrecedingMonth(currMonth);
        
        const statsCurr = calculateMonthStats(currMonth);
        const statsPrev = calculateMonthStats(prevMonth);
        
        elements.archiveAvgHabits.textContent = `${statsCurr.avgHabits} vs ${statsPrev.avgHabits}`;
        elements.archiveAvgEfficiency.textContent = `${statsCurr.avgEff} vs ${statsPrev.avgEff} / 10`;
        elements.archiveTotalExpenses.textContent = `₹${statsCurr.totalSpent.toFixed(2)} vs ₹${statsPrev.totalSpent.toFixed(2)}`;
        
        // Rebuild charts as bars
        rebuildArchiveCharts('bar');
        
        const labels = Array.from({ length: 31 }, (_, i) => `${i + 1}`);
        const currConsistency = [];
        const prevConsistency = [];
        const currEfficiency = [];
        const prevEfficiency = [];
        
        const [currYr, currMn] = currMonth.split('-');
        const [prevYr, prevMn] = prevMonth.split('-');
        
        for (let d = 1; d <= 31; d++) {
            const currDate = `${currYr}-${currMn}-${String(d).padStart(2, '0')}`;
            const prevDate = `${prevYr}-${prevMn}-${String(d).padStart(2, '0')}`;
            
            const currLog = state.logs[currDate];
            const prevLog = state.logs[prevDate];
            
            const habitsCount = state.habits ? state.habits.length : 5;
            const currPercent = currLog && habitsCount > 0 ? Math.round((currLog.score / habitsCount) * 100) : 0;
            const prevPercent = prevLog && habitsCount > 0 ? Math.round((prevLog.score / habitsCount) * 100) : 0;
            
            currConsistency.push(currPercent);
            prevConsistency.push(prevPercent);
            
            currEfficiency.push(currLog ? currLog.efficiency : null);
            prevEfficiency.push(prevLog ? prevLog.efficiency : null);
        }
        
        // Push 2 datasets for comparison
        archiveConsistencyChartInstance.data.labels = labels;
        archiveConsistencyChartInstance.data.datasets.push(
            {
                label: 'Current Month',
                data: currConsistency,
                backgroundColor: 'rgba(139, 92, 246, 0.65)',
                borderColor: '#8b5cf6',
                borderWidth: 1.5,
                borderRadius: 5
            },
            {
                label: 'Last Month',
                data: prevConsistency,
                backgroundColor: 'rgba(6, 182, 212, 0.65)',
                borderColor: '#06b6d4',
                borderWidth: 1.5,
                borderRadius: 5
            }
        );
        archiveConsistencyChartInstance.update();
        
        archiveEfficiencyChartInstance.data.labels = labels;
        archiveEfficiencyChartInstance.data.datasets.push(
            {
                label: 'Current Month',
                data: currEfficiency,
                borderColor: '#ec4899',
                backgroundColor: 'transparent',
                borderWidth: 2.5,
                tension: 0.3,
                pointRadius: 2
            },
            {
                label: 'Last Month',
                data: prevEfficiency,
                borderColor: '#10b981',
                backgroundColor: 'transparent',
                borderWidth: 2.5,
                tension: 0.3,
                pointRadius: 2
            }
        );
        archiveEfficiencyChartInstance.update();
        
    } else if (mode === 'trend-3' || mode === 'trend-6') {
        // Hide month selector
        elements.archiveMonthSelectContainer.style.display = 'none';
        
        const numDays = mode === 'trend-3' ? 90 : 180;
        const targetDates = getLastNDays(numDays);
        
        let loggedDays = 0;
        let sumHabits = 0;
        let sumEff = 0;
        
        const consistencyData = [];
        const efficiencyData = [];
        const labels = [];
        
        targetDates.forEach(dateStr => {
            const log = state.logs[dateStr];
            labels.push(dateStr.substring(5)); // MM-DD format
            
            if (log) {
                loggedDays++;
                sumHabits += log.score;
                sumEff += log.efficiency;
                
                const habitsCount = state.habits ? state.habits.length : 5;
                const scorePercent = habitsCount > 0 ? Math.round((log.score / habitsCount) * 100) : 0;
                consistencyData.push(scorePercent);
                efficiencyData.push(log.efficiency);
            } else {
                consistencyData.push(0);
                efficiencyData.push(null);
            }
        });
        
        const habitsCount = state.habits ? state.habits.length : 5;
        const avgHabitsPercent = loggedDays > 0 && habitsCount > 0 ? (((sumHabits / loggedDays) / habitsCount) * 100).toFixed(0) : 0;
        const avgEff = loggedDays > 0 ? (sumEff / loggedDays).toFixed(1) : 0;
        
        const totalSpent = state.expenses
            .filter(e => targetDates.includes(e.date))
            .reduce((acc, curr) => acc + curr.amount, 0);
            
        elements.archiveAvgHabits.textContent = `${avgHabitsPercent}% (Avg)`;
        elements.archiveAvgEfficiency.textContent = `${avgEff} / 10 (Avg)`;
        elements.archiveTotalExpenses.textContent = `₹${totalSpent.toFixed(2)}`;
        
        // Rebuild charts as line type for long-term consistency
        rebuildArchiveCharts('line');
        
        archiveConsistencyChartInstance.data.labels = labels;
        archiveConsistencyChartInstance.data.datasets.push({
            label: `${numDays}-Day Habits Trend`,
            data: consistencyData,
            borderColor: '#8b5cf6',
            backgroundColor: 'rgba(139, 92, 246, 0.05)',
            borderWidth: 2,
            fill: true,
            tension: 0.2,
            pointRadius: 1
        });
        archiveConsistencyChartInstance.update();
        
        archiveEfficiencyChartInstance.data.labels = labels;
        archiveEfficiencyChartInstance.data.datasets.push({
            label: `${numDays}-Day Efficiency Trend`,
            data: efficiencyData,
            borderColor: '#ec4899',
            backgroundColor: 'rgba(236, 72, 153, 0.05)',
            borderWidth: 2,
            fill: true,
            tension: 0.2,
            pointRadius: 1
        });
        archiveEfficiencyChartInstance.update();
    }
};

// Event listeners
elements.archiveRangeSelect.addEventListener('change', updateArchiveView);
elements.archiveMonthSelect.addEventListener('change', updateArchiveView);


// --- APP INITIALIZATION ---
window.addEventListener('DOMContentLoaded', () => {
    initDatePicker();
    initCharts();
    initDatePickerListener();
    initWeeklyTasksChart(); // Initialize weekly Gantt chart
    updateMentalMessage();
    loadSelectedDateData();
    renderTasks();
    renderWeeklyTasks(); // Render weekly checklist and timeline graph
    renderExpenses();
    updateCharts();
    updateStats();
    populateArchiveMonths();
    updateArchiveView(); // Initial rendering of archive comparison
    initGreeting(); // Initialize user name greeting
    
    // Set default dates for weekly task inputs
    document.getElementById('weekly-start-date').value = state.selectedDate;
    document.getElementById('weekly-end-date').value = state.selectedDate;
});

// --- GREETING & USERNAME LOGIC ---
const initGreeting = () => {
    state.username = localStorage.getItem('notion_tracker_active_user') || 'Guest';
    
    if (elements.greetingText) {
        const hr = new Date().getHours();
        let greetingWord = "Welcome back";
        if (hr < 12) greetingWord = "Good morning";
        else if (hr < 17) greetingWord = "Good afternoon";
        else greetingWord = "Good evening";
        
        elements.greetingText.innerHTML = `${greetingWord}, <strong style="color: var(--accent-pink);">${state.username}</strong>!`;
    }
    
    // Bind Log Out button
    const logoutBtn = document.getElementById('btn-logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('notion_tracker_active_user');
            window.location.replace('index.html');
        });
    }
};
