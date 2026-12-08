const root = document.getElementById("root");

let loading = false;
const setLoading = (b) => {
    loading = b
}
let error = "";
const setError = (e) => {
    error = e
}
let chores = [];
const setChores = (c) => {
    chores = c
}

async function fetchChores (){
    setLoading(true);
    setError("");
    await fetch("/api/chores", {
        cache: "no-store",
    }).then((response) => {
        if (!response.ok) {
            throw new Error(`Server returned ${response.status}`);
        }
        return response.json();
    }).then((data) => {
        setChores(data.chores || []);
    }).catch((error) => {
        console.error("Error fetching recipes:", error);
        setError(error.message);
    }).finally(() => {
        setLoading(false);
    });
};

async function renderDashboard() {
    root.innerHTML = "";

    const heading = document.createElement("h1");
    heading.textContent = "Dashboard";
    root.appendChild(heading);

    const choresHeading = document.createElement("h2");
    choresHeading.textContent = "Chores";
    root.appendChild(choresHeading);

    const message = document.createElement("p");
    message.textContent = "fetching...";
    root.appendChild(message);

    await fetchChores();
    if(error.length > 0){
        message.textContent = error;
        return;
    }else if (chores.length === 0) {
        message.textContent = "No chores yet. Enjoy your day off!";
        return;
    }else{
        message?.remove();
        chores.filter((chore) => !chore.isComplete).forEach((chore) => {
            const choreElement = document.createElement("article");
            choreElement.className = "chore";

            const title = document.createElement("h3");
            title.textContent = chore.title;
            choreElement.appendChild(title);

            if (chore.description && chore.description.length > 0) {
                const description = document.createElement("p");
                description.textContent = chore.description;
                choreElement.appendChild(description);
            }

            const button = document.createElement("button");
            button.type = "button"
            button.addEventListener("click", () => {
                markComplete(button);
            });
            button.textContent = "Mark as Complete"
            choreElement.appendChild(button);

            root.appendChild(choreElement);
        });
    }
}

renderDashboard();
module.exports = { renderDashboard }