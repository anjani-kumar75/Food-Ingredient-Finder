async function searchFood(){
    const food = document.getElementById("foodInput").value.trim();
    if(food===""){
        alert("Food name likho");
        return;
    }

    document.getElementById("loading").style.display="block";
    document.getElementById("result").style.display="none";
    document.getElementById("noResults").style.display="none";

    try{
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/search.php?s=${food}`
        );
        const data = await res.json();

        document.getElementById("loading").style.display="none";

        if(!data.meals){
            document.getElementById("noResults").style.display="block";
            return;
        }

        showFood(data.meals[0]);

    }catch(error){
        alert("Internet / API error");
    }
}

function showFood(meal){
    document.getElementById("result").style.display="block";

    document.getElementById("foodName").innerText = meal.strMeal;
    document.getElementById("foodArea").innerText = meal.strArea + " Cuisine";
    document.getElementById("foodImage").src = meal.strMealThumb;

    const ingredients = document.getElementById("ingredients");
    ingredients.innerHTML="";

    for(let i=1;i<=20;i++){
        const ing = meal[`strIngredient${i}`];
        const mea = meal[`strMeasure${i}`];
        if(ing && ing.trim()!==""){
            const li=document.createElement("li");
            li.innerHTML=`✔️ ${ing} - ${mea}`;
            ingredients.appendChild(li);
        }
    }

    const steps = document.getElementById("steps");
    steps.innerHTML="";
    meal.strInstructions.split('.').forEach(step=>{
        if(step.trim()!==""){
            const li=document.createElement("li");
            li.innerText=step;
            steps.appendChild(li);
        }
    });

    const videoDiv=document.getElementById("video");
    videoDiv.innerHTML="";
    if(meal.strYoutube){
        const vid=meal.strYoutube.split("v=")[1];
        videoDiv.innerHTML=`
        <h3>🎥 Recipe Video</h3>
        <iframe src="https://www.youtube.com/embed/${vid}" allowfullscreen></iframe>`;
    }
}