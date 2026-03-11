let output=document.querySelector('.output')

let adding=document.querySelector('.add')
let p=document.createElement('p')
console.log("hello jsx")
 let a=document.querySelector('.av')
        let b=document.querySelector('.bv')
adding.addEventListener('click',()=>{
       
        let sum=Number(a.value) + Number(b.value)
        p.textContent=sum

        output.appendChild(p)

})
 let substract=document.querySelector('.sub')
 substract.addEventListener('click',()=>{
//       let a=document.querySelector('.av')
//       let b=document.querySelector('.bv')
         let sum=Number(a.value) - Number(b.value)
         p.textContent="The result of Subtraction is :"+sum

         output.appendChild(p)

 })
let multiply=document.querySelector('.mul')
multiply.addEventListener('click',()=>{
        let a=document.querySelector('.av')
        let b=document.querySelector('.bv')
        let sum=Number(a.value) * Number(b.value)
        p.textContent=sum

        output.appendChild(p)

})
let divide=document.querySelector('.div')
divide.addEventListener('click',()=>{
        let a=document.querySelector('.av')
        let b=document.querySelector('.bv')
        let sum=Number(a.value) / Number(b.value)
        p.textContent=sum

        output.appendChild(p)

})