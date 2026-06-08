
document.addEventListener("DOMContentLoaded", () => {
    console.log("NCR Wheels Loaded");

    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("Thank you! Your request has been submitted.");
            this.reset();
        });
    }

    document.querySelectorAll(".faq-question").forEach((question) => {
      question.addEventListener("click", () => {
          const answer = question.nextElementSibling;
          const icon = question.querySelector("span");

          if (!answer || !icon) return;

          const isOpen = answer.style.maxHeight && answer.style.maxHeight !== "0px";

          if (isOpen) {
              answer.style.maxHeight = null;
              icon.textContent = "+";
          } else {
              answer.style.maxHeight = answer.scrollHeight + "px";
              icon.textContent = "−";
          }
      });
  });
});


