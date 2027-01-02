import { menus } from "./menu-info.js";

// ============ This function creates tab  ==============

export function tabCreate({ home = false }, tabWindow, mainElement) {
    const newTab = document.createElement("div");
    const tabName = document.createElement("span");
    const closeTab = document.createElement("span");
    closeTab.innerHTML = `
        <svg xmlns="http://w3.org" viewBox="0 0 7 7" width="13" height="11" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true">
            <path d="M0 0h1v1H0V0zm6 0h1v1H6V0zM1 1h1v1H1V1zm4 0h1v1H5V1zM2 2h1v1H2V2zm2 0h1v1H4V2zM3 3h1v1H3V3zM2 4h1v1H2V4zm2 0h1v1H4V4zM1 5h1v1H1V5zm4 0h1v1H5V5zM0 6h1v1H0V6zm6 0h1v1H6V6z"/>
        </svg>
    `;

    newTab.classList.add("tab");
    changeTabLook(tabWindow, newTab);
    closeTab.classList.add("close-tab");
    if (home) {
        const icon = document.createElement("span");
        icon.classList.add("tab-icon");
        newTab.dataset.tabName = "home";
        icon.innerHTML = `
                        <svg xmlns="http://w3.org" viewBox="0 0 16 16" width="16" height="16" fill="#ffffff" shape-rendering="crispEdges" aria-hidden="true">
                            <path d="M7 1h2v1H7V1zM6 2h4v1H6V2zM5 3h6v1H5V3zM4 4h8v1H4V4zM3 5h10v1H3V5zM2 6h12v1H2V6zM3 7h10v7H9v-4H7v4H3V7z"/>
                        </svg>
        `;

        tabName.innerHTML = "Home";
        newTab.append(icon, tabName, closeTab);
        tabWindow.appendChild(newTab);
        return;
    }
    createSpriteSheet(mainElement);

    tabName.innerHTML = "Sprite-0001";

    newTab.dataset.tabName = "Sprite-0001";
    newTab.append(tabName, closeTab);
    tabWindow.appendChild(newTab);
}

// ====================== ENDS ==================

// This function is temporary to add content on sprite sheet lol

// ============== ENDS =============================

// ========== This function changes Tab color and active unactive status =========
export function changeTabLook(tabWindow, currentTab) {
    tabWindow.querySelectorAll(".tab").forEach((tab) => {
        tab.classList.remove("active", "unactive");
        if (tab !== currentTab) {
            tab.classList.add("unactive");
        }
    });
    currentTab.classList.add("active");
}
// ================== ENDS ===============================

// ================ This function makes disabled nav item enabled such a sweet guy ==================
export function toggleMenuItem({ disabled }, menuName, itemLabel) {
    const menuList = menus[menuName];
    const item = menuList.find((entry) => entry.label === itemLabel);
    item.disabled = disabled;
}
// ================= ENDS ================================

// This funcition checks for which menu button is pressed and passes it to other function down there who then decides which button is pressed and what to do

export function menuItemAction(
    dropmenuItem,
    tabWindow,
    dropmenu,
    OpenFileDialog,
    mainElement,
) {
    dropmenuItem.forEach((item) => {
        item.addEventListener("click", () => {
            dropmenu.classList.remove("active");
            menuItemWorkDone(
                item.textContent,
                tabWindow,
                OpenFileDialog,
                mainElement,
            );
        });
    });
}

// ========================== ENDS ============================

// ========= This is the badass guy who gives the duty to other functions it gives them purpose of their life being a button you know it's  cool isn't it ? =======
function menuItemWorkDone(menuItem, tabWindow, OpenFileDialog, mainElement) {
    if (menuItem === "Home") {
        createHomeWorkspace(mainElement);
        tabCreate({ home: true }, tabWindow, mainElement);
        toggleMenuItem({ disabled: true }, "view", "Home");
    } else if (menuItem === "New...Ctrl+N") {
        OpenFileDialog();
    } else {
        console.log("Adding slowly slowly Action for this menu button");
        console.log(menuItem);
    }
}

// =============== ENDS ================================

// This function creates the  actual home workspace  if you deleted or switches to it. It  recreates it cuz it is going to look same everytime lol why saving it when recreating is fast

export function createHomeWorkspace(mainElement) {
    mainElement.innerHTML = "";
    const workspace = document.createElement("div");
    workspace.classList.add("workspace");
    const mainHead = document.createElement("div");
    mainHead.id = "main-head";
    const logo = document.createElement("img");
    logo.src = "/kiton/logo.png";
    logo.id = "logo";
    logo.alt = "logo-png";
    const createAction = document.createElement("div");
    const newFile = document.createElement("button");
    newFile.id = "newFile";
    newFile.textContent = "New File...";
    const openFile = document.createElement("button");
    openFile.textContent = "Open File...";
    const recoverFile = document.createElement("button");
    recoverFile.textContent = "Recover Files...";
    createAction.classList.add("createAction");
    createAction.append(newFile, openFile, recoverFile);
    const btns = createAction.querySelectorAll("button");
    btns.forEach((btn) => {
        btn.type = "button";
        btn.classList.add("createButton");
    });
    const mainBody = document.createElement("div");
    mainBody.id = "main-body";
    mainBody.innerHTML = `
                    <div id="main-left">
                        <h3 class="info-title">Recent Files:</h3>
                        <div class="info-box"></div>

                        <h3 class="info-title">Recent Folders:</h3>
                        <div class="info-box"></div>
                    </div>
                    <div id="main-right">
                        <h3 class="info-title">Latest News:</h3>
                        <div class="info-box-right"></div>
                    </div>
    `;

    mainHead.append(logo, createAction);
    workspace.append(mainHead, mainBody);
    console.log(mainElement);
    mainElement.append(workspace);
}
// ========================= ENDS ==================================
// THis function creates new sprite sheets
export function createSpriteSheet(mainElement) {
    console.log("I'm getting here");
    mainElement.innerHTML = `

		<div class="sprite">
			<div id="left-section">
				<div id="left-nav">
					<span class="topBtns">
						<img src="/kiton/lock.png" alt="lock.png">
					</span>
					<span class="topBtns">
						<img src="/kiton/download.png" alt="lock.png">
					</span>
					<span class="topBtns">
						<img src="/kiton/square.png" alt="lock.png">
					</span>
					<span class="topBtns">

						<img src="/kiton/menu.png" alt="lock.png">
					</span>
				</div>
			</div>
			<div id="right-section">
			</div>
		</div>
    `;
}
