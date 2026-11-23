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
            const r = Math.floor(Math.random() * 256);
            const g = Math.floor(Math.random() * 256);
            const b = Math.floor(Math.random() * 256);
            box.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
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


