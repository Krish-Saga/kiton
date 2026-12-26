import { changeTabLook, tabCreate, createHomeWorkspace } from "./action.js";
import { menus } from "./menu-info.js";
const allTabs = document.querySelectorAll(".tab");
const tabWindow = document.querySelector(".tabWindow");
const workspace = document.querySelector(".workspace");
const fsOpen = document.getElementById("newFile");
const wnBtn = document.getElementById("window-button");
const wnFrame = document.getElementById("newFileDialog");
const cancelBtn = document.getElementById("cancelBtn");
const wnHeader = document.getElementById("wnHeader");
// const nav = document.getElementById("main-nav");
const dropmenu = document.getElementById("dropdown-menu");
const createBtn = document.getElementById("okieCreate");
console.log("Dropdown:", dropmenu);
const menuButtons = document.querySelectorAll("[data-menu]");
let activeMenuNav = null;
let offsetX = 0,
    offsetY = 0,
    mouseX = 0,
    mouseY = 0;
allTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        const tabName = tab.dataset.tabName;
        if (tabName === "home") {
            workspace.innerHTML = " ";
            createHomeWorkspace(workspace);
        }

        changeTabLook(tabWindow, tab);
    });
});

wnBtn.addEventListener("click", () => {
    wnFrame.close();
});

createBtn.addEventListener("click", () => {
    tabCreate(tabWindow, workspace);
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
function createMenu(menuName) {
    const items = menus[menuName];
    dropmenu.replaceChildren();
    items.forEach((item) => {
        if (item.separator) {
            const separator = document.createElement("div");
            separator.classList.add("navMenu-separator");
            dropmenu.appendChild(separator);
            return;
        }
        const button = document.createElement("button");
        button.type = "button";
        button.classList.add("navMenu-item");
        const label = document.createElement("span");
        label.textContent = item.label;
        button.appendChild(label);

        if (item.shortcut) {
            const shortcut = document.createElement("span");
            shortcut.textContent = item.shortcut;
            button.appendChild(shortcut);
        }
        if (item.submenu) {
            const arrow = document.createElement("span");
            arrow.textContent = ">";
            button.appendChild(arrow);
        }
        button.disabled = Boolean(item.disabled);
        dropmenu.appendChild(button);
    });
}
menuButtons.forEach((mbtn) => {
    mbtn.addEventListener("click", () => {
        const menuName = mbtn.dataset.menu;
        // This close  the navDropMenu if it is active currently
        if (activeMenuNav === menuName) {
            dropmenu.classList.remove("active");
            activeMenuNav = null;
            return;
        }
        createMenu(menuName);
        const navMenuRect = mbtn.getBoundingClientRect();
        dropmenu.style.top = navMenuRect.bottom + "px";
        dropmenu.style.left = navMenuRect.left + "px";
        dropmenu.classList.add("active");
        activeMenuNav = menuName; // This is for that if condition to check the menu name on click
        document.addEventListener("click", (ev) => {
            if (dropmenu.contains(ev.target)) return;
            if (ev.target.closest("[data-menu]")) return;
            dropmenu.classList.remove("active");
            activeMenuNav = null;
        });
    });
});
