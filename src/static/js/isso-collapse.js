document.addEventListener("click", e => {
    if (!e.target.classList.contains("isso-comment-header")) return;

    const commentHeader = e.target;
    const commentRoot = commentHeader.parentElement.parentElement;
    const minimizedClass = "minimized";

    const plusIconClass = "isso-expand-icon";
    if (!commentHeader.firstElementChild?.classList.contains(plusIconClass)) {
        const plusIcon = document.createElement("span");
        plusIcon.innerHTML = "+";
        plusIcon.classList = plusIconClass;

        commentHeader.prepend(plusIcon);
    }

    commentRoot.classList.toggle(minimizedClass);
});
