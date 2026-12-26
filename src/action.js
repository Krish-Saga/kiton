export function tabCreate(tabWindow) {
    const newTab = document.createElement("div");
    const tabName = document.createElement("span");
    tabName.innerHTML = "Sprite-0001";
    const closeTab = document.createElement("span");
    closeTab.innerHTML = `
        <svg xmlns="http://w3.org" viewBox="0 0 7 7" width="13" height="11" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true">
            <path d="M0 0h1v1H0V0zm6 0h1v1H6V0zM1 1h1v1H1V1zm4 0h1v1H5V1zM2 2h1v1H2V2zm2 0h1v1H4V2zM3 3h1v1H3V3zM2 4h1v1H2V4zm2 0h1v1H4V4zM1 5h1v1H1V5zm4 0h1v1H5V5zM0 6h1v1H0V6zm6 0h1v1H6V6z"/>
        </svg>

    `;
    newTab.classList.add("tab", "unactive");
    closeTab.classList.add("close-tab");
    newTab.append(tabName, closeTab);
    tabWindow.appendChild(newTab);
}
