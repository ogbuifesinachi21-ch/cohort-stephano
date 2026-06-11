let demoTagname = document.getElementsByTagName("p");
let demoClassname = document.getElementsByClassName("demo-class");
let demoId = document.getElementById("demo=id");
let demoQuery = document.querySelector("#demo-id");

console.log(demoTagname[1])
console.log(demoClassname[0])
console.log(demoId);
console.log(demoQuery)

// let btn = document,queryselector("button").ddEventlistener("click", ()=> {
    //demoTagname[1].style.backgroundColor = "red";
     //demoClassname[0].style.backgroundColor = "red";
     //demoId.style.backgroundColor = "red";
     //demoTagname[1].setAttribute("Clas", "bg-red-400 italic underline")
    //})

// 🔥🔥 Changing an attribute
demoTagname[1].setAttribute("style", "color: red")
demoTagname[1].removeAttribute("style")

let btn = document.createElement("button")
btn.textContent = "click"
document.body.appendChild(btn)
btn.setAttribute("class", "bg-blue-800 px-4 py-2 rounded-lg text-xl font-medium text-white m-4 shadow-lg")
console.log(btn)

let unorderedList = document.createElement("ul")
let list1 = document.createElement("li")
list1.textContent = "Rice"
let list2 = document.createElement("li")
list2.textContent = "beans"
unorderedList.setAttribute("class","text-xl font-medium list-disc list-inside")
unorderedList.appendChild(list1)
unorderedList.appendChild(list2)
document.body.appendChild(unorderedList)


let foods = document.createElement("ul");
foods.setAttribute("class","text-xl font-medium list-disc list-inside")
foods.innerHTML = `
<li>Rice</li>
<li>Beans</li>
`;
document.body.appendChild(foods)
let toggleElement = document.querySelector(".toggle-me")
btn.addEventListener("click", ()=> {
    toggleElement.classList.toggle("toggle-style")
})

let btn2 = document.getElementsByTagName("button")[0];

btn2.addEventListener("mouseenter", ()=> {
    document.body.classList.toggle("bg-amber-200")
    console.log("clicked")
})