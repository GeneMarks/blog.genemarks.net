const SEARCH_SHORTCUTS = new Set(["s", "f", "/"]);
const FORM_ELEMENTS = new Set(["INPUT", "TEXTAREA", "SELECT"]);

// Register custom shortcuts
window.addEventListener("keyup", (event) => {
    const searchInput = document.getElementsByClassName("pf-searchbox-input")[0];
    if (!searchInput) {
        return;
    }

    const { activeElement } = document;
    if (event.key === "Escape") {
        if (activeElement === searchInput) {
            searchInput.blur();
        }
        return;
    }

    if (activeElement === searchInput) {
        return;
    }

    if (
        !SEARCH_SHORTCUTS.has(event.key) ||
        FORM_ELEMENTS.has(event.target.tagName) || // Don't change focus if in another text field
        event.isComposing ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
    ) {
        return;
    }

    searchInput.focus();
});
