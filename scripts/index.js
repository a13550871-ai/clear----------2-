'use strict'

const cars = document.querySelectorAll('.car')

for (const car of cars) {
    car.addEventListener('click', () => car.classList.add('active'))
}


cars.forEach(car => {
    car.addEventListener('click', () => {
        cars.forEach(car => car.classList.remove('active'))

        car.classList.add('active')
    })
})