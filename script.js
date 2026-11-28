const title = document.getElementById("title");
const subtitle = document.getElementById("subtitle");

title.textContent = "Your AI Fitness Journey Starts Here";
subtitle.textContent = "Your AI-powered fitness journey starts here.";

const generateBtn = document.getElementById("generateBtn");

const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const weightInput = document.getElementById("weight");
const heightInput = document.getElementById("height");
const goalInput = document.getElementById("goal");
const result = document.getElementById("result");

function bmicalculator(weight, height) { //function to calculate BMI
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters ** 2);
    return bmi;
}
function getGoalRecommendation(goal) {

    if (goal === "weight-loss") {
        return "Focus on a calorie deficit and regular exercise.";
    } 
    else if (goal === "muscle-gain") {
        return "Focus on resistance training and adequate protein.";
    } 
    else {
        return "Focus on regular exercise, balanced nutrition, and recovery.";
    }
}

function getBMICategory(bmi) {
    if (bmi < 18.5) {
        return "Underweight";
    } else if (bmi < 25) {
        return "Normal range";
    } else if (bmi < 30) {
        return "Overweight";
    } else {
        return "Obesity";
    }
}
function getPersonalizedWorkoutPlan(goal, bmiCategory) {

    // =========================
    // WEIGHT LOSS
    // =========================

    if (goal === "weight-loss" && bmiCategory === "Obesity") {

        return [
            {
                name: "Walking",
                type: "cardio",
                duration: 20,
                rest: 60,
                muscleGroup: "Cardio",
                difficulty: "beginner"
            },
            {
                name: "Bodyweight Squats",
                type: "strength",
                sets: 2,
                reps: 10,
                rest: 60,
                muscleGroup: "Legs",
                difficulty: "beginner"
            }
        ];
    }

    else if (goal === "weight-loss" && bmiCategory === "Overweight") {

        return [
            {
                name: "Brisk Walking",
                type: "cardio",
                duration: 25,
                rest: 60,
                muscleGroup: "Cardio",
                difficulty: "beginner"
            },
            {
                name: "Squats",
                type: "strength",
                sets: 3,
                reps: 12,
                rest: 60,
                muscleGroup: "Legs",
                difficulty: "intermediate"
            },
            {
                name: "Push-ups",
                type: "strength",
                sets: 3,
                reps: 10,
                rest: 60,
                muscleGroup: "Chest",
                difficulty: "intermediate"
            }
        ];
    }

    else if (goal === "weight-loss" && bmiCategory === "Normal range") {

        return [
            {
                name: "Jogging",
                type: "cardio",
                duration: 25,
                rest: 60,
                muscleGroup: "Cardio",
                difficulty: "beginner"
            },
            {
                name: "Squats",
                type: "strength",
                sets: 3,
                reps: 12,
                rest: 60,
                muscleGroup: "Legs",
                difficulty: "intermediate"
            },
            {
                name: "Push-ups",
                type: "strength",
                sets: 3,
                reps: 10,
                rest: 60,
                muscleGroup: "Chest",
                difficulty: "intermediate"
            }
        ];
    }

    else if (goal === "weight-loss" && bmiCategory === "Underweight") {

        return [
            {
                name: "Light Walking",
                type: "cardio",
                duration: 15,
                rest: 60,
                muscleGroup: "Cardio",
                difficulty: "beginner"
            },
            {
                name: "Bodyweight Squats",
                type: "strength",
                sets: 2,
                reps: 10,
                rest: 60,
                muscleGroup: "Legs",
                difficulty: "beginner"
            }
        ];
    }


    // =========================
    // MUSCLE GAIN
    // =========================

    else if (goal === "muscle-gain" && bmiCategory === "Underweight") {

        return [
            {
                name: "Squats",
                type: "strength",
                sets: 3,
                reps: 10,
                rest: 90,
                muscleGroup: "Legs",
                difficulty: "intermediate"
            },
            {
                name: "Push-ups",
                type: "strength",
                sets: 3,
                reps: 10,
                rest: 90,
                muscleGroup: "Chest",
                difficulty: "intermediate"
            },
            {
                name: "Rows",
                type: "strength",
                sets: 3,
                reps: 10,
                rest: 90,
                muscleGroup: "Back",
                difficulty: "intermediate"
            }
        ];
    }

    else if (goal === "muscle-gain" && bmiCategory === "Normal range") {

        return [
            {
                name: "Squats",
                type: "strength",
                sets: 4,
                reps: 8,
                rest: 120,
                muscleGroup: "Legs",
                difficulty: "intermediate"
            },
            {
                name: "Bench Press",
                type: "strength",
                sets: 4,
                reps: 8,
                rest: 120,
                muscleGroup: "Chest",
                difficulty: "intermediate"
            },
            {
                name: "Rows",
                type: "strength",
                sets: 4,
                reps: 8,
                rest: 120,
                muscleGroup: "Back",
                difficulty: "intermediate"
            }
        ];
    }

    else if (goal === "muscle-gain" && bmiCategory === "Overweight") {

        return [
            {
                name: "Squats",
                type: "strength",
                sets: 3,
                reps: 10,
                rest: 90,
                muscleGroup: "Legs",
                difficulty: "intermediate"
            },
            {
                name: "Bench Press",
                type: "strength",
                sets: 3,
                reps: 10,
                rest: 90,
                muscleGroup: "Chest",
                difficulty: "intermediate"
            },
            {
                name: "Rows",
                type: "strength",
                sets: 3,
                reps: 10,
                rest: 90,
                muscleGroup: "Back",
                difficulty: "intermediate"
            }
        ];
    }

    else if (goal === "muscle-gain" && bmiCategory === "Obesity") {

        return [
            {
                name: "Bodyweight Squats",
                type: "strength",
                sets: 2,
                reps: 10,
                rest: 90,
                muscleGroup: "Legs",
                difficulty: "beginner"
            },
            {
                name: "Wall Push-ups",
                type: "strength",
                sets: 2,
                reps: 10,
                rest: 90,
                muscleGroup: "Chest",
                difficulty: "beginner"
            },
            {
                name: "Light Rows",
                type: "strength",
                sets: 2,
                reps: 10,
                rest: 90,
                muscleGroup: "Back",
                difficulty: "beginner"
            }
        ];
    }


    // =========================
    // GENERAL FITNESS
    // =========================

    else if (goal === "general-fitness" && bmiCategory === "Underweight") {

        return [
            {
                name: "Walking",
                type: "cardio",
                duration: 15,
                rest: 60,
                muscleGroup: "Cardio",
                difficulty: "beginner"
            },
            {
                name: "Bodyweight Squats",
                type: "strength",
                sets: 2,
                reps: 10,
                rest: 60,
                muscleGroup: "Legs",
                difficulty: "beginner"
            },
            {
                name: "Push-ups",
                type: "strength",
                sets: 2,
                reps: 8,
                rest: 60,
                muscleGroup: "Chest",
                difficulty: "intermediate"
            }
        ];
    }

    else if (goal === "general-fitness" && bmiCategory === "Normal range") {

        return [
            {
                name: "Jogging",
                type: "cardio",
                duration: 20,
                rest: 60,
                muscleGroup: "Cardio",
                difficulty: "beginner"
            },
            {
                name: "Squats",
                type: "strength",
                sets: 3,
                reps: 12,
                rest: 60,
                muscleGroup: "Legs",
                difficulty: "intermediate"
            },
            {
                name: "Push-ups",
                type: "strength",
                sets: 3,
                reps: 10,
                rest: 60,
                muscleGroup: "Chest",
                difficulty: "intermediate"
            }
        ];
    }

    else if (goal === "general-fitness" && bmiCategory === "Overweight") {

        return [
            {
                name: "Brisk Walking",
                type: "cardio",
                duration: 25,
                rest: 60,
                muscleGroup: "Cardio",
                difficulty: "beginner"
            },
            {
                name: "Squats",
                type: "strength",
                sets: 3,
                reps: 10,
                rest: 60,
                muscleGroup: "Legs",
                difficulty: "intermediate"
            },
            {
                name: "Push-ups",
                type: "strength",
                sets: 3,
                reps: 8,
                rest: 60,
                muscleGroup: "Chest",
                difficulty: "intermediate"
            }
        ];
    }

    else if (goal === "general-fitness" && bmiCategory === "Obesity") {

        return [
            {
                name: "Walking",
                type: "cardio",
                duration: 20,
                rest: 60,
                muscleGroup: "Cardio",
                difficulty: "beginner"
            },
            {
                name: "Bodyweight Squats",
                type: "strength",
                sets: 2,
                reps: 10,
                rest: 60,
                muscleGroup: "Legs",
                difficulty: "beginner"
            }
        ];
    }
}


generateBtn.addEventListener("click", function(event) {
    event.preventDefault();
    
    if (                    //check if any input is empty and return a message 
    nameInput.value === "" ||
    ageInput.value === "" ||
    weightInput.value === "" ||
    heightInput.value === ""
) {
    result.innerHTML = `
    <p class="error-message">Please fill all required fields.</p>
`;

return;
}
    const age = Number(ageInput.value);
    const weight = Number(weightInput.value);
    const height = Number(heightInput.value);
    
    if (age < 13 || age > 100) {
    result.innerHTML = `
        <p class="error-message">
            Age must be between 13 and 100.
        </p>
    `;
    return;
}

else if (weight < 20 || weight > 300) {
    result.innerHTML = `
        <p class="error-message">
            Weight must be between 20 and 300 kg.
        </p>
    `;
    return;
}

else if (height < 100 || height > 250) {
    result.innerHTML = `
        <p class="error-message">
            Height must be between 100 and 250 cm.
        </p>
    `;
    return;
}
    if(goalInput.value === ""){
        result.innerHTML =`
        <p class="error-message">Please select a fitness goal.</p>
        `;
        return;
    }
    

    const user = {               //object to store user data
        name: nameInput.value,
        age: age,
        weight: weight,
        height: height,
        goal: goalInput.value
    };
    localStorage.setItem("userWeight", user.weight);
    
    

    const bmi = bmicalculator(weight, height);
    const roundedBMI = bmi.toFixed(1);
    const bmiCategory = getBMICategory(bmi);
    const recommendation = getGoalRecommendation(user.goal);
    const workoutPlan = getPersonalizedWorkoutPlan(
    user.goal,
    bmiCategory
);
    user.bmi = Number(roundedBMI);
    user.bmiCategory = bmiCategory;
    user.recommendation = recommendation;
    user.workoutPlan = workoutPlan;  //returning the workout plan based on the user's goal ["Walking", "Squats", "Push-ups", "Cycling"] for weight loss, ["Squats", "Bench Press", "Rows", "Deadlift"] for muscle gain, and ["Walking", "Push-ups", "Squats", "Plank"] for general fitness.
    let workoutHtml ="";
    for (let exercise of workoutPlan) {

    if (exercise.type === "cardio") {

        workoutHtml += `
            <li class="exercise-card">
                <strong>${exercise.name}</strong>

                <p>
                    ${exercise.muscleGroup} •
                    ${exercise.difficulty}
                </p>

                <p>
                    Duration: ${exercise.duration} minutes
                </p>

                <p>
                    Rest: ${exercise.rest} seconds
                </p>
                <button class="complete-btn">
                    Complete
                </button>
            </li>
        `;

    } else {

        workoutHtml += `
            <li class="exercise-card">
                <strong>${exercise.name}</strong>

                <p>
                    ${exercise.muscleGroup} •
                    ${exercise.difficulty}
                </p>

                <p>
                    ${exercise.sets} sets x
                    ${exercise.reps} reps
                </p>

                <p>
                    Rest: ${exercise.rest} seconds
                </p>
                <button class="complete-btn">
                    Complete
                </button>
            </li>
        `;
    }
}
     
    console.log(user);
    result.innerHTML = `
    <div class="bmi-card">
        <h2>Your BMI</h2>
        <p class="bmi-number">${user.bmi}</p>
        <p class="bmi-category">${user.bmiCategory}</p>
        <p class="recommendation">${user.recommendation}</p>

        <div class="workout-progress">
    <p>Workout Progress</p>

    <div class="progress-bar">
        <div class="progress-fill"></div>
    </div>

    <p class="progress-text">0 / ${workoutPlan.length} exercises completed</p>
</div>
        <h3>Workout Plan</h3>
        <ul>
        ${workoutHtml}
        </ul>
    <div class="water-tracker">

    <h3>Water Tracker</h3>

    <p>
        Goal: <span class="water-goal">3000</span> ml
    </p>

    <p>
        Consumed: <span class="water-consumed">0</span> ml
    </p>
    <p class="water-percentage">0% of daily goal</p>
    
    <div class="water-container">
        <div class="water-fill"></div>
    </div>


    <button class="add-water-btn">
        Add 250 ml
    </button>

</div>            
    <button id="recordWeightBtn">
    Record Weight</button>
    <div class="weight-history">
    <h3>Weight History</h3>
    <ul id="weightHistoryList"></ul>
</div>
    </div>
`;
    
    let waterConsumed = 0;
    const waterGoal = 3000;

    const addWaterBtn = document.querySelector(".add-water-btn");
    const recordWeightBtn = document.querySelector("#recordWeightBtn");
    const waterConsumedText = document.querySelector(".water-consumed");
    const waterFill = document.querySelector(".water-fill");


    recordWeightBtn.addEventListener("click", function() {
    const weightHistoryList =
    document.querySelector("#weightHistoryList");

let weights = JSON.parse(
    localStorage.getItem("weights")
) || [];

const sampleChartData = [
    { date: "2026-10-15", weight: 82 },
    { date: "2026-10-18", weight: 80 },
    { date: "2026-10-21", weight: 79 }
];

console.log(sampleChartData);


function displayWeightHistory() {
    weightHistoryList.innerHTML = "";

    for (let i = 0; i < weights.length; i++) {
        const record = weights[i];

        weightHistoryList.innerHTML += `
            <li>
                ${record.weight} kg — ${record.date}
                <button class="delete-weight-btn" data-index="${i}">
                    Delete
                </button>
            </li>
        `;
    }
}

displayWeightHistory();

weightHistoryList.addEventListener("click", function(event) {
    if (event.target.classList.contains("delete-weight-btn")) {
        const index = Number(event.target.dataset.index);

        weights.splice(index, 1);

        localStorage.setItem(
            "weights",
            JSON.stringify(weights)
        );

        displayWeightHistory();
    }
});

recordWeightBtn.addEventListener("click", function() {

    const weightRecord = {
        weight: user.weight,
        date: new Date().toISOString().split("T")[0]
    };

    console.log(weightRecord);
    const latestRecord = weights[0];

if (
    latestRecord &&
    latestRecord.weight === weightRecord.weight &&
    latestRecord.date === weightRecord.date
) {
    alert("This weight is already recorded today.");
    return;
}

    weights.unshift(weightRecord);

    localStorage.setItem(
        "weights",
        JSON.stringify(weights)
    );

    displayWeightHistory();
});
});


    addWaterBtn.addEventListener("click", function() {

    if (waterConsumed + 250 <= waterGoal) {
        waterConsumed += 250;
        waterConsumedText.textContent = waterConsumed;
        const waterPercentage =
        (waterConsumed / waterGoal) * 100;
        waterFill.style.height = `${waterPercentage}%`;
        const waterPercentageText =
        document.querySelector(".water-percentage");

        waterPercentageText.textContent =
        `${waterPercentage.toFixed(1)}% of daily goal`;
        if (waterConsumed === waterGoal) {
        addWaterBtn.disabled = true;

        waterPercentageText.textContent = "Daily water goal completed! 💧";
}
        
    }

});


    const bmiCard = document.querySelector(".bmi-card");
    if (bmiCategory === "Underweight") {
    bmiCard.classList.add("underweight");
}   else if (bmiCategory === "Normal range") {
    bmiCard.classList.add("normal");
}   else if (bmiCategory === "Overweight") {
    bmiCard.classList.add("overweight");
}   else {
    bmiCard.classList.add("obesity");
}
   let completedCount = 0;

const progressFill = document.querySelector(".progress-fill");
const progressText = document.querySelector(".progress-text");

const completeButtons = document.querySelectorAll(".complete-btn");

completeButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        if (button.classList.contains("is-completed")) {
            return;
        }

        completedCount++;

        button.textContent = "Completed ✓";

        button.parentElement.classList.add("completed");

        button.classList.add("is-completed");

        const progressPercentage =
            (completedCount / workoutPlan.length) * 100;

        progressFill.style.width = `${progressPercentage}%`;

        progressText.textContent =
            `${completedCount} / ${workoutPlan.length} exercises completed`;
        if (completedCount === workoutPlan.length) {
        progressText.textContent = "Workout Completed! 🎉";
}

    });

});

});


