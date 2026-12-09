async function fetchData() {
    let res = await fetch("http://localhost:3000/restaurant")
    try {
        if (!res.ok) {
            throw new Error("something went wrong");

        }

        let data = await res.json()
        showData(data);
    } catch (error) {
        console.log(error.message)
    }

}

async function showData(data) {
    let container = document.getElementById("container")
    let item = document.createElement("div")
    item.innerHTML = data.map((restaurant) => {
        return `
           <p> Id : ${restaurant.id}</p>
           <p>Name : ${restaurant.name}</p>
           <button id='deletebtn${restaurant.id}'>Delete</button>
           <button id='editbtn${restaurant.id}'>Edit</button>
        `
    }).join("")
    container.appendChild(item)


    data.forEach(restaurant => {
        let delbtn = document.getElementById(`deletebtn${restaurant.id}`)
        let editbtn = document.getElementById(`editbtn${restaurant.id}`)
        delbtn.onclick = () => {
            deleteData(restaurant.id);
        }
        editbtn.onclick = () => {
            editData(restaurant.id);
        }

    });




}



//delete data

async function deleteData(id) {
    let res = await fetch(`http://localhost:3000/restaurant/${id}`, { "method": "DELETE" })
    try {

        if (!res.ok) {
            throw new Error("something went wrong...");

        }
        alert("data deleted successfully...")

    } catch (error) {
        console.log(error.message)
    }
}

   //edit data


async function editData(id) {

    let restaurantId = document.getElementById("id")
    let restaurantName = document.getElementById("name")
    let image = document.getElementById("image")

    let res = await fetch(`http://localhost:3000/restaurant/${id}`)
    try {
        if (!res.ok) {
            throw new Error("Data not getting into input fields");

        }
        let data = await res.json()
        restaurantId.value = data.id
        restaurantName.value = data.name
        image.value = data.image


    } catch (error) {
        console.log(error.message)
    }

}


async function saveData() {

    let restaurantId = document.getElementById("id").value
    let restaurantName = document.getElementById("name").value
    let image = document.getElementById("image").value
    let obj = {
        "name": restaurantName,
        "image": image
    }

    let stMethod = restaurantId ? "PUT" : "POST";
    const URL = restaurantId ? `http://localhost:3000/restaurant/${restaurantId}` : "http://localhost:3000/restaurant"

    let res = await fetch(URL, {
        "method": stMethod,
        "headers": {
            "Content-Type": "application/json"
        },
        "body": JSON.stringify(obj)
    })

    try {

        if (!res.ok) {
            throw new Error("Data not Updated");

        }

        alert("data updated successfully...")

    } catch (error) {
        console.log(error.message)
    }


}



document.addEventListener("DOMContentLoaded", fetchData)


