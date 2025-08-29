
function Content() {
    const c = document.querySelector("#content");
    c.classList.toggle("text-row");
    c.classList.toggle("text-column");
}


function Tittle() {
    const t = document.querySelector("#page-title");
    const n = prompt("Ingrese nuevo titulo:", t.textContent);
    if (n) t.textContent = n;
}


let colorFlag = true;
function Description() {
    const t = document.querySelector("#desc-title");
    const p = document.querySelector("#desc-text");

    if (colorFlag) {
        t.style.color = "orange";
        p.style.color = "orange";
    } else {
        t.style.color = "pink";
        p.style.color = "pink";
    }

    colorFlag = !colorFlag;
}

function Image() {
    const area = document.querySelector("#image-area");
    const url = prompt("Ingrese URL de la imagen:");
    if (!url) return;

    const img = document.createElement("img");
    img.src = url;
    img.alt = "Imagen";
    img.style.maxWidth = "100%";
    img.style.marginTop = "15px";
    area.innerHTML = "";
    area.appendChild(img);
}
