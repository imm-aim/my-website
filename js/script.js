const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});


const eventModal = document.getElementById("eventModal");

eventModal.addEventListener("show.bs.modal", function (event) {
    const button = event.relatedTarget;

    document.getElementById("eventModalTitle").textContent = button.dataset.title;
    document.getElementById("modalConditions").textContent = button.dataset.conditions;
    document.getElementById("modalRequirements").textContent = button.dataset.requirements;
    document.getElementById("modalRegistration").textContent = button.dataset.registration;

    const registerBtn = document.getElementById("modalRegisterBtn");
    const status = button.dataset.status;
    const canRegister = status === "open" || status === "limited";

    registerBtn.disabled = !canRegister;
});

document.getElementById("modalRegisterBtn").addEventListener("click", function () {
    alert("Вы записаны на мероприятие!");
});