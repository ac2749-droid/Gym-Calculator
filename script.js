document.getElementById("calculatorForm").addEventListener("submit", function(e) {
  e.preventDefault(); // stop the form from refreshing the page

  // Get values from inputs
  let weight = parseFloat(document.getElementById("weight").value);
  let height = parseFloat(document.getElementById("height").value) / 100; // convert cm → meters
  let age = parseInt(document.getElementById("age").value);
  let gender = document.getElementById("gender").value;
  let activity = parseFloat(document.getElementById("activity").value);

  // --- BMI Calculation ---
  let bmi = weight / (height * height);
  let bmiCategory = "";
  if (bmi < 18.5) {
    bmiCategory = "Underweight";
  } else if (bmi < 24.9) {
    bmiCategory = "Normal weight";
  } else if (bmi < 29.9) {
    bmiCategory = "Overweight";
  } else {
    bmiCategory = "Obese";
  }

  // --- BMR Calculation (Basal Metabolic Rate) ---
  let bmr;
  if (gender === "male") {
    bmr = 10 * weight + 6.25 * (height * 100) - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * (height * 100) - 5 * age - 161;
  }

  // --- Daily Calorie Needs ---
  let dailyCalories = bmr * activity;

  // Display results
  document.getElementById("result").innerHTML = `
    <h3>Results:</h3>
    <p><strong>BMI:</strong> ${bmi.toFixed(1)} (${bmiCategory})</p>
    <p><strong>Estimated Daily Calories:</strong> ${dailyCalories.toFixed(0)} kcal</p>
  `;
});
