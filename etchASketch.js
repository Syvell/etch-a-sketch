const body = document.querySelector("body");
const refresh = document.getElementById("refresh");

const populateGrid = (size = 16) => {
    const container = document.createElement("div");
    container.id = "container"
    body.appendChild(container);

    for(let i=0; i<size; i++) {
        const row = document.createElement("div");
        row.classList.add("row");
        container.appendChild(row);
        for(let j=0; j<size; j++) {
            const box = document.createElement("div");
            box.classList.add("box");
            row.appendChild(box);
        }
    }
}

const colorBoxes = () =>  {
    const boxes = document.querySelectorAll(".box");

    boxes.forEach((box) => {
        box.addEventListener('mouseenter', () => {
            if(box.classList.contains('color')) {
                const currentOpacity = parseFloat(window.getComputedStyle(box).opacity);
                const newOpacity = Math.min(1, Math.round((currentOpacity + 0.1) * 100) / 100);
                box.style.opacity = newOpacity;
            } else {
                const r = Math.floor(Math.random() * 255);
                const g = Math.floor(Math.random() * 255);
                const b = Math.floor(Math.random() * 255);
                box.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
                box.style.opacity = 0.1;
                box.classList.add('color')
            }
        });
    });
}

populateGrid();
colorBoxes();

refresh.addEventListener("click", () => {
    const answer = prompt("Set the number of squares for the grid maximum of 100.");
    if (answer <= 100) {
        document.getElementById("container").remove();
        document.documentElement.style.setProperty('--grid-height', answer);
        populateGrid(answer);
        colorBoxes();
    } else {
        alert("Incorrect value enter make sure it is a number no greater than 100");
    }
});


