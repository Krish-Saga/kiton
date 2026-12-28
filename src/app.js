import {
    toggleMenuItem,
    changeTabLook,
    tabCreate,
    createHomeWorkspace,
    menuItemAction,
} from "./action.js";
import { menus } from "./menu-info.js";

const tabWindow = document.querySelector(".tabWindow");
const mainElement = document.querySelector("main");
const colorOptions = document.querySelectorAll("#color-options > span");
const workspace = document.querySelector(".workspace");
const wnDialogBtn = document.getElementById("window-button");
const wnDialogFrame = document.getElementById("newFileDialog");
const cancelBtn = document.getElementById("cancelBtn");
const wnHeader = document.getElementById("wnHeader");
// const nav = document.getElementById("main-nav");
const dropmenu = document.getElementById("dropdown-menu");
const createBtn = document.getElementById("okieCreate");
const menuButtons = document.querySelectorAll("[data-menu]");
const backOptions = document.querySelectorAll("#back-options > span");
let activeMenuNav = null;
let offsetX = 0,
    offsetY = 0,
    mouseX = 0,
    mouseY = 0;

wnDialogBtn.addEventListener("click", () => {
    wnDialogFrame.close();
});
colorOptions.forEach((option) => {
    option.addEventListener("click", () => {
        colorOptions.forEach((item) => {
            item.classList.remove("color-mode-active");
        });
        option.classList.add("color-mode-active");
    });
});

backOptions.forEach((option) => {
    option.addEventListener("click", () => {
        backOptions.forEach((item) => {
            item.classList.remove("back-mode-active");
        });
        option.classList.add("back-mode-active");
    });
});

createBtn.addEventListener("click", () => {
    tabCreate({ home: false }, tabWindow, workspace, mainElement);
    wnDialogFrame.close();
});
workspace.addEventListener("click", (ev) => {
    if (ev.target.closest("#newFile")) {
        wnDialogFrame.showModal();
    }
});
tabWindow.addEventListener("click", (ev) => {
    const tab = ev.target.closest(".tab");
    if (!tab) return; // checks if tab is there  on click and not other thing of body

    const tabName = tab.dataset.tabName;

    if (ev.target.closest(".close-tab")) {
        const nextTab = tab.previousElementSibling || tab.nextElementSibling;
        if (tab.classList.contains("active")) {
            if (nextTab) {
                changeTabLook(tabWindow, nextTab);
            }

            workspace.innerHTML = " ";
        }
        tab.remove();
        if (tabName === "home") {
            toggleMenuItem({ disabled: false }, "view", "Home");
        }
        return;
    }
    if (tabName === "home") {
        console.log("clicking dude");
        workspace.innerHTML = " ";
        createHomeWorkspace(workspace);
    } else {
        workspace.innerHTML = " ";
        console.log("here too");
    }

    changeTabLook(tabWindow, tab);
});
cancelBtn.addEventListener("click", () => {
    wnDialogFrame.close();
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
    wnDialogFrame.style.top = wnDialogFrame.offsetTop - offsetY + "px";
    wnDialogFrame.style.left = wnDialogFrame.offsetLeft - offsetX + "px";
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
    const dropmenuItem = dropmenu.querySelectorAll(".navMenu-item");
    menuItemAction(
        dropmenuItem,
        workspace,
        tabWindow,
        dropmenu,
        () => wnDialogFrame.showModal(),
        mainElement,
    );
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

document.addEventListener("keydown", (ev) => {
    console.log(ev.key);
});
