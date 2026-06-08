let moon = document.querySelector("#moon1");
let container1 = document.querySelector("#con1")
let sun = document.querySelector("#sun");
let run = document.querySelector("#btn2");
let display = document.querySelector("p");
let textarea = document.querySelector("textarea");
let savednotes = localStorage.getItem("note");
let deletenotes = document.querySelector("#delete");
let clear = document.querySelector("button")
let fav = document.querySelector("#fav")
let input = document.querySelector("#take")
let home = document.querySelector("#bh")
let menu = document.querySelector("#menu")
let search = document.querySelector(".hide")
let redo = document.querySelector("#user")
redo.addEventListener("click",()=>{
  window.location.href = "https://signup-naitik.netlify.app/"
})
if(savednotes){
    display.textContent = savednotes;
    textarea.value = savednotes;
}
search.addEventListener("click",()=>{
     Toastify({
        text: "No Result Found Check Below",
        duration: 3000,
        style: {
        background: "#4CAF50"
    }
  }).showToast();
})
menu.addEventListener("click",()=>{
     Toastify({
        text: "Naitik is working on this Feature",
        duration: 3000,
        style: {
        background: "#4CAF50"
    }
  }).showToast();
})
input.addEventListener("click",()=>{
     Toastify({
        text: "No result find scroll below",
        duration: 3000,
        style: {
        background: "#4CAF50"
    }
  }).showToast();
})
home.addEventListener("click",()=>{
      Toastify({
        text: "Already At home Page",
        duration: 3000,
        style: {
        background: "#4CAF50"
    }
  }).showToast();
});
clear.addEventListener("click",()=>{
     textarea.value = "";
      Toastify({
        text: "Note Cleared!",
        duration: 3000,
        style: {
        background: "#4CAF50"
    }
  }).showToast();
})
fav.addEventListener("click",()=>{
      Toastify({
        text: "Added to Favourites",
        duration: 3000,
        style: {
        background: "#4CAF50"
    }
  }).showToast();
})
deletenotes.addEventListener("click",()=>{
    Toastify({
        text: "Note Deleted!",
        duration: 3000,
        style: {
        background: "#4CAF50"
    }
  }).showToast();
    localStorage.removeItem("note");
    display.innerText = "";
})
moon.addEventListener("click",()=>{
    document.body.style.backgroundColor = "#121D2F";
    container1.style.backgroundColor = "blue";
    document.body.style.color = "white";
    sun.style.color = "yellow";
     Toastify({
        text: "Switched to dark mode",
        duration: 3000,
        style: {
        background: "#4CAF50"
    }
  }).showToast();
});
sun.addEventListener("click",()=>{
    document.body.style.backgroundColor = "white"
    container1.style.backgroundColor = ""
    document.body.style.color = ""
    sun.style.color = "";
     Toastify({
        text: "switched to Default mode",
        duration: 3000,
        style: {
        background: "#4CAF50"
    }
  }).showToast();
})
run.addEventListener("click",()=>{
      Toastify({
        text: "Note Saved!",
        duration: 3000,
        style: {
        background: "#4CAF50"
    }
  }).showToast();
        const value = textarea.value;
        localStorage.setItem("note",value);
        display.textContent = value;
})