const btn = document.getElementById("btn");

const tips = [
  "Drink at least 8 glasses of water daily 💧",
  "Exercise for 30 minutes every day 🏃",
  "Eat more fruits and vegetables 🍎",
  "Avoid junk food and sugary drinks 🚫",
  "Get at least 7-8 hours of sleep 😴",
  "Maintain a balanced diet 🥗",
  "Reduce screen time before bed 📵",
  "Stay active throughout the day 🚶",
  "Practice mindfulness or meditation 🧘",
  "Limit salt and sugar intake ⚠️"
];

function showRandomTip() {
  const randomIndex = Math.floor(Math.random() * tips.length);
  document.getElementById("tip").innerHTML = "Tip: " + tips[randomIndex];
}

window.onload = showRandomTip;

btn.addEventListener("click", function () {
  const height = parseFloat(document.getElementById("height").value) / 100;
  const weight = parseFloat(document.getElementById("weight").value);

  const result = document.getElementById("result");
  const category = document.getElementById("category");
  const card = document.getElementById("card");

  if (!height || !weight || height <= 0 || weight <= 0) {
    result.innerHTML = "Please enter valid values";
    category.innerHTML = "";
    return;
  }

  const bmi = weight / (height * height);
  result.innerHTML = "BMI: " + bmi.toFixed(2);

  if (bmi < 18.5) {
    category.innerHTML = "Underweight 😟";
    card.style.background = "#74b9ff";
  } else if (bmi < 25) {
    category.innerHTML = "Normal 😊";
    card.style.background = "#55efc4";
  } else if (bmi < 30) {
    category.innerHTML = "Overweight 😐";
    card.style.background = "#ffeaa7";
  } else {
    category.innerHTML = "Obesity 😷";
    card.style.background = "#ff7675";
  }
});