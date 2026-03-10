import "./style.css";

console.log(`Hello, lukejans.dev!`);

const githubLink = document.getElementById("github-link");

document.addEventListener("keydown", (e) => {
    const inInputElement = ["INPUT", "TEXTAREA", "SELECT"].includes(
        document.activeElement.tagName,
    );

    if (inInputElement) {
        return;
    }

    if (!e.metaKey && !e.ctrlKey) {
        switch (e.key) {
            case "g":
                githubLink.click();
                break;
            default:
                break;
        }
    }
});
