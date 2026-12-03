const RAINBOWMODE_KEY_COMBO = "rainbowmode";

let keys = new Array();
document.addEventListener("keydown", (event) => {
    if (
        event.isComposing ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
    ) {
        return;
    }

    // Ensure array doesn't infinitely balloon with every keydown
    if (keys.length === RAINBOWMODE_KEY_COMBO.length)
    {
        keys.shift();
    }

    keys.push(event.key);

    if (keys.join("") === RAINBOWMODE_KEY_COMBO) {
        console.log("RAINBOW MODE ACTIVATED!");
        document.documentElement.classList.toggle("rainbowmode");
    }
});
