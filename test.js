let output = document.querySelector(".output")

let a = document.querySelector(".av")
let b = document.querySelector(".bv")

document.querySelector(".add").addEventListener("click", () => {
let result = Number(a.value) + Number(b.value)
output.textContent = "Result: " + result
})

document.querySelector(".sub").addEventListener("click", () => {
let result = Number(a.value) - Number(b.value)
output.textContent = "Result: " + result
})

document.querySelector(".mul").addEventListener("click", () => {
let result = Number(a.value) * Number(b.value)
output.textContent = "Result: " + result
})

document.querySelector(".div").addEventListener("click", () => {

if(Number(b.value) === 0){
output.textContent = "Cannot divide by zero"
}else{
let result = Number(a.value) / Number(b.value)
output.textContent = "Result: " + result
}

})

/* SIN */

document.querySelector(".sin").addEventListener("click", () => {

let radians = Number(a.value) * (Math.PI/180)

let result = Math.sin(radians)

output.textContent = "sin(" + a.value + ") = " + result

})

/* COS */

document.querySelector(".cos").addEventListener("click", () => {

let radians = Number(a.value) * (Math.PI/180)

let result = Math.cos(radians)

output.textContent = "cos(" + a.value + ") = " + result

})

/* SQRT */

document.querySelector(".sqrt").addEventListener("click", () => {

let result = Math.sqrt(Number(a.value))

output.textContent = "√" + a.value + " = " + result

})

/* CLEAR */

document.querySelector(".clear").addEventListener("click", () => {

a.value = ""
b.value = ""
output.textContent = ""

})
