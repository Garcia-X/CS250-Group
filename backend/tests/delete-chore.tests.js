
const { test } = require("node:test");
const assert = require("node:assert/strict");

// backend url
const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

// test info from supabase
const householdID = process.env.TEST_HOUSEHOLD_ID;
const userID = process.env.TEST_USER_ID;

const choreID1 = process.env.TEST_CHORE_ID_1;
const choreID2 = process.env.TEST_CHORE_ID_2;

// check the test info is present
if (!householdID || !userID || !choreID1 || !choreID2) {
    throw new Error("Missing required environment variables for testing.");
}

// Acceptance Criterion: A user can delete an existing chore.
test("Chore successfully deleted", async () => {
    const response = await fetch(
        `${BASE_URL}/api/household/chore/${choreID1}`,
        {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                householdID: householdID,
                userID: userID
            })
        }
    );

    const data = await response.json();
    console.log("Delete response:", data);

    assert.equal(
        response.status,
        200,
        "Expected status code 200 for successful deletion"
    );
});

// Acceptance Criterion: A deleted chore no longer appears on the dashboard.
test("Chore successfully deleted from dashboard", async () => {
    const deleteResponse = await fetch(
        `${BASE_URL}/api/household/chore/${choreID2}`,
        {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                householdID: householdID,
                userID: userID
            })
        }
    );

    assert.equal(
        deleteResponse.status,
        200,
        "Expected status code 200 for successful deletion"
    );

    // retrieve the household's chores
    const params = new URLSearchParams({
        householdID: householdID,
        userID: userID
    });

    const getResponse = await fetch(
        `${BASE_URL}/api/chores?${params.toString()}`
    );

    assert.equal(
        getResponse.status,
        200,
        "Expected status code 200 for retrieving chores"
    );

    const data = await getResponse.json();

    // make sure deleted chore is not in the list of chores
    const deletedChore = data.chores.find(
        chore => chore.choreid === choreID2
    );

    assert.equal(
        deletedChore,
        undefined,
        "Deleted chore should not be present in the list of chores"
    );
});
