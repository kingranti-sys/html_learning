// let setup = document.getElementById("joke-setup");
// let punchline = document.getElementById("joke-punchline");
// let jokeBtn = document.getElementById("jokeBtn");

// function randomJoke() {
//     fetch("http://www.official-joke-api.appspot.com/random_joke")
//     .then(Response => Response.json())
//     .then(data => {
//         setup.textContent = `Setup: ${data.setup}`
//         punchline.textContent = `Punchline: ${data.punchline}`
        
       
//     })
//     .catch(error => {
//         console.log("error:", error)
//     setup.textContent = "Something went wrong"
//     punchline.textContent = ""
// })
// }
// jokeBtn.addEventListener("click", randomJoke);


// async function getJoke() {
//     try {
//         const response = await fetch("http://www.official-joke-api.appspot.com/random_joke")
//         const data = await response.json()

//         setup.textContent = data.setup;
//         punchline.textContent = data.punchline;
//     }
//     catch(error) {
//         setup.textContent = "Failed to fetch joke"
//     }
// }
// jokeBtn.addEventListener("click", getJoke);




// let imgBtn = document.getElementById("imgBtn");
// let img = document.getElementById("dogImg")

// imgBtn.addEventListener("click", async () => {
//     try {
//         const response = await fetch("https://dog.ceo/api/breeds/image/random")

//         const data = await response.json()
//         // console.log(data.message)
//         img.src = data.message;
//     }
//     catch(error) {
//         console.log("error:", error)
//     }
// })


let store = document.querySelector(".store-container")

async function fetchProducts() {
    try {
        const res = await fetch("https://fakestoreapi.com/products")
        const data = await res.json()

        console.log(data);

        let results = data;

        results.forEach((result) => {
            store.innerHTML += `
            <div class="card" data-aos="fade-up-right" data-aos-duration="1500">
            <div class="card-img-top">
                <img src=${result.image} alt=${result.title}>
            </div>

            <div class="class-body">
                <h4 class="title">${result.title}</h4>
                <p class="description">${result.description}</p>
            </div>

            <div class="card-bottom">
                <p class="price">$${result.price}</p>
                <button class="card-btn">Add to cart</button>
            </div>`
        })
    } catch(error) {
        console.log("error:", error)
    }
}

fetchProducts()



// async function fetchCar() {
//     try {
//         const response = await fetch("https://car-api2.p.rapidapi.com/api/vin/1GTG6CEN0L1139305", {
//             headers: {
//                 "X-RapidAPI-Host": "car-api2.p.rapidapi.com",
//                 "X-RapidAPI-Key": "554fc241c7mshd50a1a6b45454cap12e8a5jsn944a1a366391"
//             }
//         })

//         const data = await response.json()
//         console.log(data)
//     } catch(error) {
//         console.log("error", error)
//     }
    
// }

// fetchCar()

var typed = new Typed('#main', {
    strings: ['My name is Segun', 'I love Javascript', 'Welcome to the world of coding'],
    typedSpeed: 50, // speed of typing
    backspeed: 20, //speed of deleting
    backspeed: 1000, //length of the time before deleting
    loop: true //continue displaying the strings over and over again
})







AOS.init();