/**
 * @jest-environment jsdom
 */

beforeEach(() => {
    document.body.innerHTML = `<div id="root"></div>`;
    jest.resetModules();
    ({ fetchChores, renderDashboard } = require("./dashboard"));
});

test("chores render", async () => {
    global.fetch = jest.fn(async () =>
        Promise.resolve({
            ok: true,
            json: () =>
                Promise.resolve({
                    chores: [
                        {
                            title: "TestChore",
                            description: null,
                            isComplete: false
                        }
                    ]
                })
        })
    );
    const { renderDashboard } = require("./dashboard.js");
    await renderDashboard();
    expect(document.querySelector("h3").textContent).toBe("TestChore");
});