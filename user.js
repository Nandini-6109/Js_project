async function displayData() {

    let res = await fetch("http://localhost:3000/restaurant")

    try {
        if (!res.ok) {
            throw new Error("data not getting...");

        }
        let data = await res.json()
        show(data)

    } catch (error) {

    }

}

async function show(data) {

    let container = document.getElementById("container")
    let item = document.createElement("div")
    item.innerHTML = data.map(restaurant => {
        return `
        
        <p>Name : ${restaurant.name}</p>
        <img src='${restaurant.image}'>
        `
    }).join("")

    container.append(item)

}

displayData()