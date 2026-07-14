let Recipes = document.querySelector(".food-container")


async function fetchFood() {
    try {
        const response = await fetch("https://the-mexican-food-db.p.rapidapi.com", {
            headers: {
                "X-RapidAPI-Host": "the-mexican-food-db.p.rapidapi.com",
                "X-RapidAPI-Key": "554fc241c7mshd50a1a6b45454cap12e8a5jsn944a1a366391"
            }
        })

         const data = await response.json()
    console.log(data)

    let results = data;

    results.forEach((result) => {
    Recipes.innerHTML += `
         <div class="card">

            <div class="card-img-top">
                <img src="${result.image}" alt="${result.title}">
            </div>

            <div class="cardpbody">
                <h3 class="level">${result.difficulty}</h3>
                <p class="number">${result.id}</p>
                <h4 class="title">${result.title}</ha>
            </div>
        </div>
        `
    })
    }
    catch(error) {
        console.log("errpr:", error)
    }
}

fetchFood()