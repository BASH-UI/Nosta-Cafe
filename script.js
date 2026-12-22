
const menuTabs = document.querySelectorAll(".menu-tab");
const menuContents = document.querySelectorAll(".menu-content");

menuTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        const selectedCategory = tab.dataset.category;

        menuContents.forEach((content) => {
            content.hidden = content.id !== selectedCategory;
        });
    });
});
