const moreBtn = document.getElementById("more-btn");
const hiddenBoxes = document.querySelectorAll(".hidden");

moreBtn.addEventListener("click", () => {

    hiddenBoxes.forEach(box => {
        box.style.display = "flex";
    });

    moreBtn.style.display = "none";
});