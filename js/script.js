document.addEventListener("DOMContentLoaded", () => {

  /* ===== CLASS BUTTONS ===== */
  const buttons = document.querySelectorAll(".class-buttons button");
  const title = document.getElementById("class-title");
  const desc = document.getElementById("class-desc");
  const times = document.getElementById("class-times");
  const img = document.getElementById("class-img");

  const classData = {
    yoga: {
      title: "Why are your Yoga?",
      desc: "Yoga improves flexibility, balance and mental health.",
      times: [
        "Saturday–Sunday: 8:00am - 10:00am",
        "Monday–Tuesday: 10:00am - 12:00pm",
        "Wednesday–Friday: 3:00pm - 6:00pm"
      ],
      img: "images/yoga.jpg"
    },
    group: {
      title: "Why Group Training?",
      desc: "Group training keeps you motivated.",
      times: [
        "Monday–Friday: 6:00am - 8:00am",
        "Saturday: 9:00am - 11:00am"
      ],
      img: "images/group.webp"
    },
    solo: {
      title: "Why Solo Training?",
      desc: "Solo training gives you full control.",
      times: ["Everyday: 7:00am - 9:00pm"],
      img: "images/solo.jpg"
    },
    stretching: {
      title: "Why Stretching?",
      desc: "Stretching improves flexibility.",
      times: [
        "Tuesday–Thursday: 5:00pm - 6:00pm",
        "Sunday: 10:00am - 11:00am"
      ],
      img: "images/stret.webp"
    }
  };

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      buttons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      const data = classData[button.dataset.class];

      title.textContent = data.title;
      desc.textContent = data.desc;
      img.src = data.img;

      times.innerHTML = "";
      data.times.forEach(t => {
        const p = document.createElement("p");
        p.textContent = t;
        times.appendChild(p);
      });
    });
  });

  /* ===== NAVBAR SCROLL ===== */
  const header = document.getElementById("header");
  const homeSection = document.getElementById("home");

  window.addEventListener("scroll", () => {
    if (window.scrollY > homeSection.offsetHeight - 80) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  /* ===== BMI CALCULATOR ===== */

const heightInput = document.getElementById("height");
const weightInput = document.getElementById("weight");
const pointer = document.getElementById("bmi-pointer");
const bmiText = document.querySelector(".bmi-result h3");

function hesaplaBMI() {
  const height = heightInput.value / 100;
  const weight = weightInput.value;

  if (!height || !weight) return;

  const bmi = weight / (height * height);

  let durum = "";
  let left = "";

  if (bmi < 18.5) {
    durum = "Underweight";
    left = "10%";
  } else if (bmi < 25) {
    durum = "Normal";
    left = "30%";
  } else if (bmi < 30) {
    durum = "Overweight";
    left = "50%";
  } else if (bmi < 35) {
    durum = "Obese";
    left = "70%";
  } else {
    durum = "Extremely Obese";
    left = "90%";
  }

  /* animasyon reset */
  pointer.style.opacity = "0";
  bmiText.style.opacity = "0";
  

  setTimeout(() => {
    pointer.style.left = left;
    pointer.style.opacity = "1";
    bmiText.style.opacity = "1";
    bmiText.innerHTML = `Your BMI<br>${bmi.toFixed(2)} (${durum})`;
  }, 100);
}


[heightInput, weightInput].forEach(input => {
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      hesaplaBMI();
    }
  });
});


});
