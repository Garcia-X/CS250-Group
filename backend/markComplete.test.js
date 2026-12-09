
const request = require("supertest");

// Mock Supabase
global.mockSupabase = {
    from: jest.fn()
};

jest.mock("@supabase/supabase-js", () => ({
    createClient: jest.fn(() => global.mockSupabase)
}));

const app = require("./server");

// Test 1: Successfully complete a chore
test("should mark a chore as complete", async () => {

    const membershipQuery = {
        select: jest.fn().mockReturnThis(),
        eq: jest.fn().mockReturnThis(),
        maybeSingle: jest.fn().mockResolvedValue({
            data: { user_id: "user123" },
            error: null
        })
    };

    const choreQuery = {
        update: jest.fn().mockReturnThis(),
        eq: jest.fn().mockReturnThis(),
        select: jest.fn().mockReturnThis(),
        maybeSingle: jest.fn().mockResolvedValue({
            data: { choreid: "chore123", completed: true },
            error: null
        })
    };

    mockSupabase.from
        .mockReturnValueOnce(membershipQuery)
        .mockReturnValueOnce(choreQuery);

    const response = await request(app)
        .put("/api/household/chore/chore123/complete")
        .send({
            householdID: "house123",
            userID: "user123"
        });

    expect(response.status).toBe(200);

    expect(response.body.message).toBe(
        "Chore completed successfully."
    );

    expect(choreQuery.update).toHaveBeenCalledWith({
        completed: true
    });
});

// Test 2: Missing required information
test("should return an error if required information is missing", async () => {

    const response = await request(app)
        .put("/api/household/chore/chore123/complete")
        .send({
            householdID: "house123"
        });

    expect(response.status).toBe(400);

    expect(response.body.error).toBe(
        "Missing required information."
    );
});
