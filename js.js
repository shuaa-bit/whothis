const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const btnGroup = document.querySelector(".btn-group");
const heading = document.querySelector("h1");

const startRect = noBtn.getBoundingClientRect();

noBtn.addEventListener("mouseover", () => {
    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;

    const targetX = Math.max(20, Math.floor(Math.random() * maxX));
    const targetY = Math.max(20, Math.floor(Math.random() * maxY));

    const moveX = targetX - startRect.left;
    const moveY = targetY - startRect.top;

    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
});

yesBtn.addEventListener("click", () => {
    heading.textContent = "walang pilitan to ah";
    btnGroup.style.display = "none";
});
