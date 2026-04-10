
const inputNumero1 = document.getElementById("inpNum1")
const inputNumero2 = document.getElementById("inpNum2")

const btnSuma = document.getElementById("btn-suma")
const btnResta = document.getElementById("btn-resta")
const btnMult = document.getElementById("btn-mult")
const btnDiv = document.getElementById("btn-div")
const btnTema = document.getElementById("btn-tema")
const parrafoResultado = document.getElementById("res")

function suma() {
    const val1 = parseInt(inputNumero1.value)
    const val2 = parseInt(inputNumero2.value)

    parrafoResultado.innerText = val1 + val2
}
btnSuma.addEventListener("click", suma)

function resta() {
    const val1 = parseInt(inputNumero1.value)
    const val2 = parseInt(inputNumero2.value)

    parrafoResultado.innerText = val1 - val2
}
btnResta.addEventListener("click", resta)

function mult() {
    const val1 = parseInt(inputNumero1.value)
    const val2 = parseInt(inputNumero2.value)

    parrafoResultado.innerText = val1 * val2
}
btnMult.addEventListener("click", mult)

function div() {
    const val1 = parseInt(inputNumero1.value)
    const val2 = parseInt(inputNumero2.value)

    parrafoResultado.innerText = val1 / val2
}
btnDiv.addEventListener("click", div)

function cambiarTema() {
    document.body.classList.toggle("oscuro")
}
btnTema.addEventListener("click", cambiarTema)
