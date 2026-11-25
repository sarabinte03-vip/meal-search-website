
function searchMeal() {

    var name = document.getElementById("mealName").value;

    var web = "https://www.themealdb.com/api/json/v1/1/search.php?s=" + name;

    fetch(web)

    .then(response => response.json())

    .then(data => {

        console.log(data);

    })

    .catch(error => {

        console.log(error);

    });

}

function searchMeal() {

    var name = document.getElementById("mealName").value;

    var web = "https://www.themealdb.com/api/json/v1/1/search.php?s=" + name;

    fetch(web)

    .then(response => response.json())

    .then(data => {

        console.log(data);

        if (data.meals == null) {

            document.getElementById("showMeals").innerHTML =
            "No Meal Found";

            return;

        }

        moreSteps(data.meals);

    })

    .catch(error => {

        console.log(error);

    });

}


function moreSteps(data) {

    var mealContainer =
    document.getElementById("showMeals");

    mealContainer.innerHTML = "";

    for (var a = 0; a < data.length; a++) {

        var newDiv = document.createElement("div");

        
newDiv.innerHTML =

"<h2>Meal Name: " +
data[a].strMeal + "</h2>" +

"<p><b>Meal ID:</b> " +
data[a].idMeal + "</p>" +

"<img src='" +
data[a].strMealThumb +
"' width='250'>" +

"<p><b>Meal Title:</b> " +
data[a].strMeal + "</p>" +

"<p><b>Cooking Instructions:</b></p>" +

"<p>" +
data[a].strInstructions +
"</p>";
