document.addEventListener('DOMContentLoaded', () => {
    const carListContainer = document.getElementById('car-list-container');

    const cars = [
      {
        "id": 1,
        "make": "Toyota",
        "model": "Camry",
        "year": 2022,
        "price": 25000
      },
      {
        "id": 2,
        "make": "Honda",
        "model": "Accord",
        "year": 2023,
        "price": 27000
      },
      {
        "id": 3,
        "make": "Ford",
        "model": "Mustang",
        "year": 2021,
        "price": 45000
      }
    ];

    cars.forEach(car => {
        const carCard = document.createElement('div');
        carCard.classList.add('car-card');

        const carTitle = document.createElement('h2');
        carTitle.textContent = `${car.make} ${car.model}`;

        const carYear = document.createElement('p');
        carYear.textContent = `Year: ${car.year}`;

        const carPrice = document.createElement('p');
        carPrice.textContent = `Price: $${car.price}`;

        carCard.appendChild(carTitle);
        carCard.appendChild(carYear);
        carCard.appendChild(carPrice);

        carListContainer.appendChild(carCard);
    });
});
