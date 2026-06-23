const bgContainer = document.getElementById("bgContainer");

function buildMatrixBackground() {

    bgContainer.innerHTML = "";

    const charWidth = 95;
    const columnCount = Math.ceil(window.innerWidth / charWidth) + 1;

    let textBlock = "";

    for (let i = 0; i < 60; i++) {
        textBlock += "LOVE ME<br>";
    }

    for (let i = 0; i < columnCount; i++) {

        const col = document.createElement("div");
        col.className = "matrix-column";

        const moveDiv = document.createElement("div");
        moveDiv.className = "matrix-move";

        moveDiv.innerHTML = textBlock + textBlock;

        col.style.opacity = (Math.random() * 0.5 + 0.3).toFixed(2);
        moveDiv.style.animationDelay = (Math.random() * -10) + "s";

        col.appendChild(moveDiv);
        bgContainer.appendChild(col);
    }
}

window.addEventListener("resize", buildMatrixBackground);

function triggerYes() {

    document.getElementById("viewInterface").style.display = "none";
    document.getElementById("smileContainer").style.display = "block";

}

function triggerNo() {

    const frame = document.getElementById("popupWindow");

    frame.style.transform = "translate(4px,4px)";

    setTimeout(() => frame.style.transform = "translate(-4px,-4px)",40);
    setTimeout(() => frame.style.transform = "translate(4px,-4px)",80);

    setTimeout(() => {

        document.getElementById("viewInterface").style.display = "none";

        buildMatrixBackground();

        bgContainer.style.display = "flex";

        setTimeout(() => {
            bgContainer.style.opacity = "1";
        },10);

        document.getElementById("neonSet").style.display = "flex";

    },130);

}