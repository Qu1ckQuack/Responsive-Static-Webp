const text = "Big gay like you shouldn't be here"

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function scippie(text) {
    console.log("Hey!")
    await sleep(2000);
    console.log(text);
}

scippie(text);

const button = document.querySelectorAll(".favorite-btn");

button.forEach(button => {
    button.addEventListener("click", () => {
        const star = button.querySelector("#star");

        console.log(star)
        star.classList.toggle("fa-regular");
        star.classList.toggle("fa-solid");
    })
})

const menu = document.getElementById("burger");
const sidebar = document.getElementById("sidebar");

menu.addEventListener("click", () => {
    sidebar.classList.toggle("active");
    menu.classList.toggle("fa-bars");
    menu.classList.toggle("fa-xmark")
})


