const fsOpen = document.getElementById("newFile");
const wnBtn = document.getElementById("window-button");
const wnFrame = document.getElementById("newFileDialog");
const cancelBtn = document.getElementById("cancelBtn");
const wnHeader = document.getElementById("wnHeader");
let offsetX = 0,
    offsetY = 0,
    mouseX = 0,
    mouseY = 0;

wnBtn.addEventListener("click", () => {
    wnFrame.close();
});
fsOpen.addEventListener("click", () => {
    wnFrame.showModal();
});
cancelBtn.addEventListener("click", () => {
    wnFrame.close();
});

wnHeader.addEventListener("pointerdown", dragMouseDown);

function dragMouseDown(e) {
    e.preventDefault();
    mouseX = e.clientX;
    mouseY = e.clientY;
    document.addEventListener("pointermove", elementDrag);
    document.addEventListener("pointerup", stopDragElement);
}
function elementDrag(e) {
    e.preventDefault();
    offsetX = mouseX - e.clientX;
    offsetY = mouseY - e.clientY;
    mouseX = e.clientX;
    mouseY = e.clientY;
    wnFrame.style.top = wnFrame.offsetTop - offsetY + "px";
    wnFrame.style.left = wnFrame.offsetLeft - offsetX + "px";
}
function stopDragElement() {
    document.removeEventListener("pointermove", elementDrag);
    document.removeEventListener("pointerup", stopDragElement);
}
