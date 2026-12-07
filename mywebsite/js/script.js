// js/script.js - loaded on the index (top) page only

// 1) Welcome pop-up window, shown when the page finishes loading
window.onload = function () {
  alert("Welcome to Ammajaan's Recipes! Try the serving calculator below.");
};

// 2) My own function: scale the biryani ingredients to the number of servings typed by the user
function scaleServings() {
  var servings = Number(document.getElementById("servings").value);
  var result = document.getElementById("scalerResult");

  // check the user input
  if (!Number.isInteger(servings) || servings < 1 || servings > 50) {
    result.className = "error";
    result.innerHTML = "Please enter a whole number from 1 to 50.";
    return;
  }

  // amounts needed for ONE serving
  var perServing = [
    { name: "Basmati or chinigura rice", amount: 100, unit: "g" },
    { name: "Chicken pieces", amount: 150, unit: "g" },
    { name: "Onions (sliced)", amount: 0.5, unit: "medium" },
    { name: "Yogurt", amount: 50, unit: "g" },
    { name: "Ginger-garlic paste", amount: 0.5, unit: "tbsp" },
    { name: "Ghee or oil", amount: 10, unit: "ml" }
  ];

  var html = "Ingredients for " + servings + " serving" + (servings > 1 ? "s" : "") + ":<ul>";
  for (var i = 0; i < perServing.length; i++) {
    var item = perServing[i];
    var total = Math.round(item.amount * servings * 10) / 10;
    html += "<li>" + total + " " + item.unit + " " + item.name + "</li>";
  }
  html += "</ul>";

  result.className = "";
  result.innerHTML = html;
}

// 3) Recipe suggestion form: show a thank-you message instead of reloading the page
function submitSuggestion(event) {
  event.preventDefault();
  var name = document.getElementById("recipeName").value;
  document.getElementById("suggestionStatus").textContent =
    "Thank you! I will think about adding \"" + name + "\" to the site.";
  document.getElementById("recipeName").value = "";
  document.getElementById("recipeNotes").value = "";
}
