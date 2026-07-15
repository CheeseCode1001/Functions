const carData = [
    {
        id: 1,
        title: "Mercedes GLE 350",
        brand: "Mercedes",
        description: "Black Big Mercedes GLE 350, with lether interior and AI",
        price: "$2000"
    },
    {
        id: 2,
        title: "Rolls Royce Phantom",
        brand: "Rolls Royce",
        description: "Gold Rolls Royce Phantom, with V6 engine, 1000m/s",
        price: "$2000"
    },
    {
        id: 3,
        title: "BMW M5",
        brand: "BMW",
        description: "Gray Sport BMW M5, with V8 turbo engine, 1000m/s",
        price: "$20000"
    },
    {
        id: 4,
        title: "Lamborghini Urus SE",
        brand: "Lamborghini",
        description: "Red Sport Lamborghini Urus SE, with V10 turbo engine, 1000km/s",
        price: "$20000"
    },
]

// Caheck if there is a data in the localstorage, if there is render it else use trhe car data
const storedData = JSON.parse(localStorage.getItem("SadiyaCars")) || carData

// Function to save the data in Localstorage
function save() {
    localStorage.setItem("SadiyaCars", JSON.stringify(storedData));
    render();
}

// This Function is used to display the cars in the Car List
function render() {
    const carList = document.getElementById("carList");
    carList.innerHTML = "";
    storedData.forEach(car => {
        carList.innerHTML += `
         <div class="car">
            <h2>${car.title}</h2>
            <h3>${car.brand}</h3>
            <p>${car.description}</p>
            <h2>${car.price}</h2>
            <button class="btn" onclick="editCar(${car.id})">Edit</button>
            <button class="btn" onclick="deleteCar(${car.id})" style="background:red;">Delete</button>
        </div>
        `;
    });
}

function addCar(){
    const title = prompt('Enter car title:')
    const brand = prompt('Enter car brand:')
    const description = prompt('Enter car description:')
    const price = prompt('Enter car price:')

    if (title && brand && description && price) {
        const newCar = {id: Date.now(), title, brand, description, price}
        storedData.push(newCar)
        save()
    }
}

function editCar(id) {
    const car = storedData.find(car => car.id === id);
    const newTitle = prompt("Enter new title:", car.title);
    const newBrand = prompt("Enter new brand:", car.brand);
    const newDescription = prompt("Enter new description:", car.description);
    const newPrice = prompt("Enter new price:", car.price);

    if (newTitle && newBrand && newDescription && newPrice) {
        car.title = newTitle;
        car.brand = newBrand;
        car.description = newDescription;
        car.price = newPrice; 
         save();
    };
}

function deleteCar(id) {
    const car = storedData.find(car => car.id === id);
    const confirmDelete = confirm(`Are you sure you want to delete ${car.title}?`);
   if (confirmDelete) {
        const index = storedData.findIndex(car => car.id === id);
        if (index !== -1) {
            storedData.splice(index, 1);
            save();
        }
    }
}

render();