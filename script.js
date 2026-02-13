const healthMilestones = {
    smoking: [
        "Lung function improves by 30%",
        "Risk of heart disease drops by 50%",
        "Circulation and lung function significantly improved"
    ],
    junkfood: [
        "Weight loss of 15-25 lbs possible",
        "Improved energy levels and metabolism",
        "Reduced risk of diabetes and heart disease"
    ],
    gym: [
        "Gain 5-10 lbs of muscle mass",
        "Improved cardiovascular health",
        "Increased strength and endurance by 40%"
    ]
};

function calculate() {
    const habit = document.getElementById('habit').value;
    const frequency = parseFloat(document.getElementById('frequency').value);
    const cost = parseFloat(document.getElementById('cost').value);
    const timeSpent = parseFloat(document.getElementById('timeSpent').value);

    const daysInYear = 365;
    const moneySaved = frequency * cost * daysInYear;
    const minutesSaved = frequency * timeSpent * daysInYear;
    const hoursSaved = Math.round(minutesSaved / 60);
    const daysSaved = Math.round(minutesSaved / 1440);

    document.getElementById('moneySaved').textContent = '$' + moneySaved.toFixed(2);
    
    let timeText = hoursSaved + ' hours';
    if (daysSaved > 0) {
        timeText = daysSaved + ' days (' + hoursSaved + ' hours)';
    }
    document.getElementById('timeSaved').textContent = timeText;

    const milestones = healthMilestones[habit];
    const randomMilestone = milestones[Math.floor(Math.random() * milestones.length)];
    document.getElementById('healthMilestone').textContent = randomMilestone;

    document.getElementById('results').classList.remove('hidden');
}
