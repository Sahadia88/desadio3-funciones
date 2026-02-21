let color = "";

const key = document.getElementById("key");

document.addEventListener('keydown', function (event) {
    if (event.key === 'a') {
        color = "pink";
        key.style.backgroundColor = color;

    } else if (event.key === 's') {
        color = "orange";
        key.style.backgroundColor = color;

    } else if (event.key === 'd') {
        color = "skyblue";
        key.style.backgroundColor = color;

    } else if (event.key === 'q') {
        crearDiv("purple");

    } else if (event.key === 'w') {
        crearDiv("gray");
    
    } else if (event.key === 'e') {
        crearDiv("brown");
     }
    });

function crearDiv(color) {
    const nuevo = document.createElement("div");
    nuevo.style.width = "200px";
    nuevo.style.height = "200px";
    nuevo.style.backgroundColor = color;
    document.body.appendChild(nuevo);
}