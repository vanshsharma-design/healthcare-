 document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const body = document.body;
    const toggleBtn = document.getElementById('toggle-btn');
    const weightInput = document.getElementById('weight');
    const generateScheduleBtn = document.getElementById('generateScheduleBtn');
    const scheduleList = document.getElementById('scheduleList');
    const taskInput = document.getElementById('taskInput');
    const taskTime = document.getElementById('taskTime');
    const repeatDailyCheckbox = document.getElementById('repeatDaily');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');
    const reminderInput = document.getElementById('reminderInput');
    const reminderTime = document.getElementById('reminderTime');
    const reminderRepeatCheckbox = document.getElementById('reminderRepeat');
    const setReminderBtn = document.getElementById('setReminderBtn');
    const reminderList = document.getElementById('reminderList');
    const tipText = document.getElementById('tip-text');
    const waterProgress = document.getElementById('waterProgress');
    const progressText = document.getElementById('progress-text');
    const addWaterBtn = document.getElementById('addWaterBtn');
    const completedList = document.getElementById('completedList');

    // New Streak elements
    const streakCountSpan = document.getElementById('streakCount');
    let streak = parseInt(localStorage.getItem('healthStreak')) || 0;
    let lastCompletionDate = localStorage.getItem('lastCompletionDate') || null;

    // Daily Tips Array
    const dailyTips = [
        "Drink at least 8 glasses of water a day to stay hydrated.",
        "Take a 15-minute walk after every meal to aid digestion.",
        "Incorporate a mix of fruits and vegetables into every meal.",
        "Aim for at least 7-8 hours of quality sleep each night.",
        "Stretch for 10 minutes every morning to improve flexibility.",
        "Practice mindful breathing to reduce stress and anxiety.",
        "Replace one sugary drink with water each day.",
        "Listen to your body; rest when you feel tired."
    ];

    let currentWaterIntake = 0;
    const waterGoal = 2000; // in ml
    const waterIncrement = 250; // in ml

    // Functions
    function getRandomTip() {
        const randomIndex = Math.floor(Math.random() * dailyTips.length);
        return dailyTips[randomIndex];
    }

    function updateProgressBar() {
        const percentage = (currentWaterIntake / waterGoal) * 100;
        waterProgress.style.width = `${percentage}%`;
        progressText.textContent = `${Math.round(percentage)}% Complete`;
    }

    function updateStreak() {
        const today = new Date().toLocaleDateString();

        if (lastCompletionDate === today) {
            // Already completed a task today, no change
        } else if (lastCompletionDate === null || new Date(lastCompletionDate).getDate() === new Date().getDate() - 1) {
            // New streak or continued streak
            streak++;
        } else {
            // Streak broken
            streak = 1;
        }

        lastCompletionDate = today;
        localStorage.setItem('healthStreak', streak);
        localStorage.setItem('lastCompletionDate', lastCompletionDate);
        streakCountSpan.textContent = streak;
    }

    // Event Listeners
    toggleBtn.addEventListener('click', () => {
        body.classList.toggle("dark");
        const icon = toggleBtn.querySelector('i');
        if (body.classList.contains("dark")) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });

    generateScheduleBtn.addEventListener('click', () => {
        const weight = weightInput.value;
        scheduleList.innerHTML = "";
        if (!weight) {
            alert("Please enter your weight first!");
            return;
        }
        const plan = weight < 60
            ? ["7 AM: Light Yoga", "8 AM: Healthy Breakfast", "6 PM: Evening Walk", "9 PM: Sleep Early"]
            : ["6 AM: Jogging", "8 AM: Protein Breakfast", "7 PM: Gym Workout", "11 PM: Sleep"];
        
        plan.forEach(item => {
            const li = document.createElement("li");
            li.innerHTML = `
                <span class="schedule-text">${item}</span>
                <div class="action-buttons">
                    <button class="mini-btn set-reminder-btn"><i class="fas fa-bell"></i></button>
                    <button class="mini-btn add-task-btn"><i class="fas fa-plus"></i></button>
                    <button class="mini-btn mark-complete-btn"><i class="fas fa-check"></i></button>
                </div>
            `;
            
            const markCompleteBtn = li.querySelector('.mark-complete-btn');
            markCompleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const completedItemText = li.querySelector('.schedule-text').textContent;
                
                const completedLi = document.createElement("li");
                completedLi.textContent = completedItemText;
                completedLi.classList.add('completed');
                
                completedList.appendChild(completedLi);
                li.remove();
                
                // Call the new streak function
                updateStreak();
            });

            const reminderBtn = li.querySelector('.set-reminder-btn');
            reminderBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const [time, ...messageParts] = li.querySelector('.schedule-text').textContent.split(':');
                const message = messageParts.join(':').trim();
                
                const reminderLi = document.createElement("li");
                reminderLi.textContent = `${time.trim()}: ${message}`;
                reminderLi.classList.add("glow");
                reminderList.appendChild(reminderLi);
                
                reminderLi.addEventListener('click', () => reminderLi.remove());
                
                alert(`Reminder set for: ${message} at ${time}`);
            });
            
            const addTaskBtnInSchedule = li.querySelector('.add-task-btn');
            addTaskBtnInSchedule.addEventListener('click', (e) => {
                e.stopPropagation();
                const [time, ...messageParts] = li.querySelector('.schedule-text').textContent.split(':');
                const message = messageParts.join(':').trim();

                const taskLi = document.createElement("li");
                taskLi.textContent = `${time.trim()} - ${message}`;
                taskList.appendChild(taskLi);
                taskLi.addEventListener('click', () => taskLi.remove());

                alert(`Task added: ${message}`);
            });
            
            scheduleList.appendChild(li);
        });
    });

    addTaskBtn.addEventListener('click', () => {
        const task = taskInput.value;
        const time = taskTime.value;
        const repeat = repeatDailyCheckbox.checked;
        if (!task || !time) {
            alert("Please enter a task and a time!");
            return;
        }
        const li = document.createElement("li");
        li.textContent = `${time} - ${task} ${repeat ? "(Daily)" : ""}`;
        taskList.appendChild(li);
        li.addEventListener('click', () => li.remove());
        taskInput.value = "";
        taskTime.value = "";
    });

    setReminderBtn.addEventListener('click', () => {
        const reminder = reminderInput.value;
        const time = reminderTime.value;
        const repeat = reminderRepeatCheckbox.checked;
        if (!reminder || !time) {
            alert("Please enter a reminder and a time!");
            return;
        }
        const li = document.createElement("li");
        li.textContent = `${time} - ${reminder} ${repeat ? "(Daily)" : ""}`;
        li.classList.add("glow");
        reminderList.appendChild(li);
        li.addEventListener('click', () => li.remove());
        reminderInput.value = "";
        reminderTime.value = "";
    });

    addWaterBtn.addEventListener('click', () => {
        currentWaterIntake += waterIncrement;
        if (currentWaterIntake > waterGoal) {
            currentWaterIntake = waterGoal;
        }
        updateProgressBar();
    });

    // Initial load
    tipText.textContent = getRandomTip();
    updateProgressBar();
    streakCountSpan.textContent = streak; // Set the initial streak count on load
}); 