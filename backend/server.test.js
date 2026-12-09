//do "npm test backend/server.test.js" in terminal to run
require("dotenv").config({
    path: require("path").resolve(__dirname, ".env")
});

const request = require("supertest");
const server = require("./server");

test("Unit test with server: Accessing chores while not logged", async () => {
    server.savedHouseholdID = "";
    
    const response = await request(server)
        .get("/api/chores")

    expect(response.status).toBe(401);
})

test("Integration test with server: Household Name", async () => {
    const householdName = "testHouse";
    const username = "person1";

    const response = await request(server)
        .post("/api/household")
        .send({
            householdName,
            username
        });

    expect(response.body.Household.name).toBe(householdName);
});

test("Household ID is Required", async () => {
    const householdID = "";
    const choreTitle = "chore";

    const response = await request(server)
        .post("/api/household/chore")
        .send({
            choreTitle,
            householdID
        });

    expect(response.body.error).toBe("Household ID is required.");
});

test("Non-empty Chore Name is Enforced", async () => {
    const householdName = "testHouse";
    const username = "person1";

    const response1 = await request(server)
        .post("/api/household")
        .send({
            householdName,
            username
        });

    const householdID = response1.body.Household.householdID;
    const choreTitle = "";

    const response2 = await request(server)
        .post("/api/household/chore")
        .send({
            choreTitle,
            householdID
        });

    expect(response2.body.error).toBe("Chore title must be a non-empty string.");
});
