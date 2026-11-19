const container = document.querySelector(".container")

for(let i=0; i<16; i++) {
    const row = document.createElement("div");
    row.classList.add("row");
    container.appendChild(row);
    for(let j=0; j<16; j++) {
        const box = document.createElement("div");
        box.classList.add("box");
        row.appendChild(box);
    }
}


const boxes = document.querySelectorAll(".box");

boxes.forEach((box) => {
    box.addEventListener('mouseenter', () => {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        box.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    });
});