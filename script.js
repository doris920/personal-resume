
// ===== 自動更新頁尾年份 =====
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// ===== 網頁區塊滑入效果 =====
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.1
});

sections.forEach((section) => {
    section.classList.add("reveal");
    observer.observe(section);
});

// ===== SKILL TAG CLICK INTERACTION =====

document.addEventListener("DOMContentLoaded", function () {

    const skillTags = document.querySelectorAll(".skill-tag");

    skillTags.forEach(function (tag) {

        tag.addEventListener("click", function () {

            skillTags.forEach(function (item) {
                item.classList.remove("active");
            });

            if (!tag.classList.contains("active")) {
                tag.classList.add("active");
            }

        });

    });

});