// console.log("🗝️")

const name = document.querySelector(".name")
const pass=document.querySelector(".number")
const btn=document.querySelector(".btn")
const btn1=document.querySelector(".btn1")

const a = document.createElement("p")
a.textContent = "hello world"
console.log(a)

const div = document.createElement("div")

div.innerHTML = `
    <div> 
        <img src="../image.png">
        <p>hello world</p>
    </div>

`

btn.addEventListener('click', function(){
    console.log(name.value, pass.value)
    document.body.appendChild(a)
})

console.log(name.value)
console.log(pass)
console.log(btn)

const age=document.querySelector(".age")

btn1.addEventListener('dblclick',function(){
    console.log(a)
    document.body.appendChild(div)
    a.remove()
    // a.textContent="personal details"
    //  document.body.appendChild(a)
})

