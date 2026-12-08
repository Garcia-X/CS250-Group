const root = document.getElementById("root");

// get household and user IDs saved when user created or joins household
const householdID = sessionStorage.getItem("householdID");
const userID = sessionStorage.getItem("userID");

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
async function addChore (choreTitle) {
    try {
        const response = await fetch("/api/household/chore", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                choreTitle: choreTitle,
                householdID: householdID
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Could not add chore.");
        }
        //refresh dashboard to display new chore
        await renderDashboard();
    } catch (error) {
        alert(error.message || "Could not connect to the server.");
    }
}
//delete chore from household
async function deleteChore(button) {
    //confirm user wants to delete chore
    if (!confirm("Are you sure you want to delete this chore?")) {
        return;
    }
    try {
       const response = await fetch(`/api/household/chore/${encodeURIComponent(button.dataset.choreid)}`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                householdID: householdID,
                userID: userID
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Could not delete chore.");
        }
        //refresh dashboard to remove deleted chore
        await renderDashboard();
    } catch (error) {
        alert(error.message || "Could not connect to the server.");
    }   
}


 // Mark chore as complete
async function markComplete(button) {
    try {
        const response = await fetch(`/api/household/chore/${encodeURIComponent(button.dataset.choreid)}/complete`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                householdID: householdID,
                userID: userID
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Could not complete chore.");
        }

        // refresh dashboard to move chore to Completed
        await renderDashboard();

    } catch (error) {
        alert(error.message || "Could not connect to the server.");
    }
}


async function fetchChores (){
    setLoading(true);
    setError("");
     await fetch(`/api/chores?householdID=${encodeURIComponent(householdID)}&userID=${encodeURIComponent(userID)}`, {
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

    //create plus button
    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.textContent = "+";
    addButton.addEventListener("click", () => {
        addForm.style.display = "block";
        choreInput.focus();
    });
    root.appendChild(addButton);

    //create form to add chore
    const addForm = document.createElement("form");
    addForm.style.display = "none";

    const choreInput = document.createElement("input");
    choreInput.type = "text";
    choreInput.placeholder = "Enter chore title";
    choreInput.maxLength = 100;
    addForm.appendChild(choreInput);

    const submitButton = document.createElement("button");
    submitButton.type = "submit";
    submitButton.textContent = "Add Chore";
    addForm.appendChild(submitButton);

    //send chore to backend when form is submitted
    addForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const choreTitle = choreInput.value.trim();
        if (choreTitle.length === 0) {
            alert("Chore title cannot be empty.");
            return;
        }
        submitButton.disabled = true;
        submitButton.textContent = "Adding...";
        await addChore(choreTitle);
        
    });
        root.appendChild(addForm);

    const message = document.createElement("p");
    message.textContent = "fetching...";
    root.appendChild(message);
    //check if the user created or joined a household
    if (!householdID || !userID) {
        message.textContent = "You must create or join a household first.";
        return;
    }

    await fetchChores();
    if(error.length > 0){
        message.textContent = error;
        return;
    }else if (chores.length === 0) {
        message.textContent = "No chores yet. Enjoy your day off!";
        return;
    }else{
        message?.remove()
        
    }

     // Display chores that are not completed
    chores.filter(chore => !chore.completed).forEach((chore) => {
        const choreElement = document.createElement("article");
        choreElement.className = "chore";

        const title = document.createElement("h3");
        title.textContent = chore.title;
        choreElement.appendChild(title);

        // Mark as Complete button
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "Mark as Complete";
        button.dataset.choreid = chore.choreid;

        button.addEventListener("click", () => {
            markComplete(button);
        });

        choreElement.appendChild(button);

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.dataset.choreid = chore.choreid;

        deleteButton.addEventListener("click", () => {
            deleteChore(deleteButton);
        });

        choreElement.appendChild(deleteButton);

        root.appendChild(choreElement);
    });

    // Completed heading
    const completedHeading = document.createElement("h2");
    completedHeading.textContent = "Completed";
    root.appendChild(completedHeading);

    // Display only completed chores
    chores.filter(chore => chore.completed).forEach((chore) => {
        const choreElement = document.createElement("article");
        choreElement.className = "chore";

        const title = document.createElement("h3");
        title.textContent = chore.title;
        choreElement.appendChild(title);

        root.appendChild(choreElement);
    });
}

renderDashboard();
module.exports = { renderDashboard }
