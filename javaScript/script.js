
const menuButton = document.getElementById("menuButton");
const mobileMenu = document.getElementById("mobileMenu");

menuButton.addEventListener("click", () => {
    mobileMenu.classList.toggle("menu-open");

    const isOpen = mobileMenu.classList.contains("menu-open");

    menuButton.setAttribute("aria-expanded", isOpen);
});

//cursor light
const cursorLight = document.querySelector(".cursor-light");

document.addEventListener("mousemove", (event) => {
    cursorLight.style.left = `${event.clientX}px`;
    cursorLight.style.top = `${event.clientY}px`;
});


//send-me message email

const inputEmail = document.querySelector("#email");
const buttonSend = document.querySelector("#send-email");

buttonSend.addEventListener("click", () => {
    const message = inputEmail.value;

    if (!message.trim()) {
        return;
    }

    const email = "guilhermesilvaalvescardoso@gmail.com";
    const subject = "Contato pelo portfólio";

    const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

    window.location.href = mailto;
});