const fsOpen = document.getElementById("newFile");
const wnBtn = document.getElementById("window-button");
const wnFrame = document.getElementById("newFileDialog");
const cancelBtn = document.getElementById("cancelBtn");

wnBtn.addEventListener("click", () => {
    wnFrame.close();
});
fsOpen.addEventListener("click", () => {
    wnFrame.showModal();
});
cancelBtn.addEventListener("click", () => {
    wnFrame.close();
});
