//runs this code once while loading
window.addEventListener("load", () => {
  const myName = document.querySelector("#myName");
  let iterations = 0;
  const interval = setInterval(() => {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    iterations += 1;
    myName.innerText = myName.dataset.value
      .split("")
      .map((letter, index) => {
        if (index < iterations) {
          return myName.dataset.value[index];
        }
        return letters[Math.floor(Math.random() * 26)];
      })
      .join("");
    if (iterations >= myName.dataset.value.length) {
      clearInterval(interval);
    }
  }, 75);
});

const element = document.querySelector("#myName");

function animateText() {
  let iterations = 0;
  const interval = setInterval(() => {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    iterations += 1;
    element.innerText = element.innerText
      .split("")
      .map((letter, index) => {
        if (index < iterations) {
          return element.dataset.value[index];
        }
        return letters[Math.floor(Math.random() * 26)];
      })
      .join("");
    if (iterations >= element.dataset.value.length) {
      clearInterval(interval);
    }
  }, 75);
}
//animate on hover
element.addEventListener("mouseenter", animateText);
element.addEventListener("mouseleave", () => {
  element.innerText = element.dataset.value;
});

function setupScrollButton(buttonId, destinationId) {
  const button = document.getElementById(buttonId);
  button.onclick = function () {
    document
      .getElementById(destinationId)
      .scrollIntoView({ behavior: "smooth" });
  };
}

setupScrollButton("aboutBtn", "aboutId");
setupScrollButton("skillsBtn", "serviceId");
setupScrollButton("contactBtn", "socialId");
setupScrollButton("educationBtn", "educationId");

function fillProgressBar(id) {
  setInterval(() => {}, 1000);
  const progressBar = document.getElementById(id);
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        progressBar.style.width = document.getElementById(id).innerText;
      }
    });
  });
  observer.observe(progressBar);
}

fillProgressBar("pythonProgressBar");
fillProgressBar("flutterProgressBar");
fillProgressBar("phpProgressBar");
fillProgressBar("javaProgressBar");
fillProgressBar("cppProgressBar");
