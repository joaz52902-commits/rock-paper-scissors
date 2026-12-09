const opcionesJuego = ["piedra", "papel", "tijera"]
let ganadasMaquina = 0
let ganadasHumano = 0

const botonTijera = document.querySelector("#tijera")
const botonRoca = document.querySelector("#roca")
const botonPapel = document.querySelector("#papel")

botonTijera.addEventListener("click", () => { simularPartida(botonTijera.value) })
botonRoca.addEventListener("click", () => { simularPartida(botonRoca.value) })
botonPapel.addEventListener("click", () => { simularPartida(botonPapel.value) })

const mostrarResult = document.querySelector("#mostrar")
const mostrarPuntaje = document.querySelector("#mostrar-puntajes")

function getComputerChoice() {
    const index = Math.floor(Math.random() * 3)
    const eleccion = opcionesJuego[index]
    return eleccion
}

function simularPartida(eleccion) {
    const eleccionCompu = getComputerChoice()
    const eleccionHumano = eleccion

    if (ganadasHumano === 5 || ganadasMaquina ===5) {
        return
    }

    if (eleccionCompu === eleccionHumano) {
        mostrarResult.textContent = "Empate"
        mostrarPuntaje.textContent = `Computadora: ${ganadasMaquina}, Tú: ${ganadasHumano}`

    }

    else if ((eleccionCompu === "piedra" && eleccionHumano === "tijera") || (eleccionCompu === "tijera" && eleccionHumano === "papel") || (eleccionCompu === "papel" && eleccionHumano === "piedra")) {
        ganadasMaquina += 1
        mostrarResult.textContent = "Has perdido"
        mostrarPuntaje.textContent = `Computadora: ${ganadasMaquina}, Tú: ${ganadasHumano}`
    }

    else {
        ganadasHumano += 1
        mostrarResult.textContent = "Has ganado"
        mostrarPuntaje.textContent = `Computadora: ${ganadasMaquina}, Tú: ${ganadasHumano}`
    }

    if (ganadasHumano === 5) {
        mostrarResult.textContent = "Felicidades has ganado!!!!!"
        return
    }

    if (ganadasMaquina === 5) {
        mostrarResult.textContent = "OHH no has perdido"
        return
    }

}
