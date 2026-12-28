const aboutButton = document.querySelector(".button");
const messageEl = document.getElementById("message");

if (aboutButton && messageEl) {
    aboutButton.addEventListener("click", () => {
        const isHidden = messageEl.hidden;
        messageEl.hidden = !isHidden;
        aboutButton.setAttribute("aria-expanded", String(isHidden));
    });
}
