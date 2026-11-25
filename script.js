
var allMeals = [];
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

    var mealContainer =
    document.getElementById("showMeals");

    mealContainer.innerHTML = "";

    document.getElementById("showAllBtn").style.display =
    "none";

    if (name.trim() == "") {

        alert("Please enter a meal name");

        return;

    }

    mealContainer.innerHTML = "Loading meals...";

    var web =
    "https://www.themealdb.com/api/json/v1/1/search.php?s="
    + encodeURIComponent(name);

    fetch(web)

    .then(response => response.json())

    .then(data => {

        if (data.meals == null) {

            mealContainer.innerHTML = "No Meal Found";

            allMeals = [];

            return;

        }

        allMeals = data.meals;

        moreSteps(allMeals);

    })

    .catch(error => {

        console.log(error);

        mealContainer.innerHTML =
        "Unable to fetch meals. Please try again.";

    });

}


       allMeals = data.meals;
       moreSteps(allMeals);

    })

    .catch(error => {

        console.log(error);

    });

}



function moreSteps(data) {

    var mealContainer =
    document.getElementById("showMeals");

    var limit = parseInt(
        document.getElementById("mealLimit").value
    );

    if (isNaN(limit) || limit < 1) {
        limit = 5;
    }

    mealContainer.innerHTML = "";

    for (var a = 0; a < limit && a < data.length; a++) {

        var newDiv = document.createElement("div");

        newDiv.innerHTML =
        newDiv.classList.add("format");

        "<h2>" + data[a].strMeal + "</h2>" +

        "<p>Meal ID: " + data[a].idMeal + "</p>" +

        "<img src='" + data[a].strMealThumb +
        "' width='250'>" +

        "<p><b>Meal Title:</b> " +
        data[a].strMeal + "</p>" +

        "<p><b>Cooking Instructions:</b></p>" +

        "<p>" + data[a].strInstructions + "</p>";

        mealContainer.appendChild(newDiv);

    }

    if (limit < data.length) {

        document.getElementById("showAllBtn").style.display =
        "inline-block";

    } else {

        document.getElementById("showAllBtn").style.display =
        "none";

    }

}

function showAllMeals() {

    var mealContainer =
    document.getElementById("showMeals");

    mealContainer.innerHTML = "";

    for (var a = 0; a < allMeals.length; a++) {

        var newDiv = document.createElement("div");

        newDiv.innerHTML =
        newDiv.classList.add("format");
        "<h2>" + allMeals[a].strMeal + "</h2>" +

        "<p>Meal ID: " +
        allMeals[a].idMeal + "</p>" +

        "<img src='" +
        allMeals[a].strMealThumb +
        "' width='250'>" +

        "<p><b>Meal Title:</b> " +
        allMeals[a].strMeal + "</p>" +

        "<p><b>Cooking Instructions:</b></p>" +

        "<p>" +
        allMeals[a].strInstructions +
        "</p>";

        mealContainer.appendChild(newDiv);

    }

    document.getElementById("showAllBtn").style.display =
    "none";

}
