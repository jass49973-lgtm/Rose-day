const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});
const roseContainer = document.querySelector(".roses");

for (let i = 0; i < 15; i++) {
  const rose = document.createElement("div");
  rose.classList.add("rose");
  rose.innerText = "🌹";
  rose.style.left = Math.random() * 100 + "vw";
  rose.style.animationDuration = 3 + Math.random() * 5 + "s";
  rose.style.fontSize = 20 + Math.random() * 20 + "px";
  roseContainer.appendChild(rose);
}
function yesClick() {
  document.body.innerHTML = `
    <div style="text-align:center; padding:40px">
      <h1 style="color:red">Happy Rose Day 🌹❤️</h1>
      <p style="font-size:18px">
        Thank you for accepting my rose 🌹<br><br>
        This is just a small surprise,<br>
        but my feelings for you are real 💖<br><br>
        Stay smiling always 😊
      </p>
    </div>
  `;
}