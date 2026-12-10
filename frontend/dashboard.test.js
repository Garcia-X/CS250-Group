/**
 * @jest-environment jsdom
 */

beforeEach(() => {
    document.body.innerHTML = `<div id="root"></div>`;
    jest.resetModules();
    global.fetch = jest.fn(async () =>
        Promise.resolve({
            ok: true,
            json: () =>
                Promise.resolve({
                    chores: [{
                        title: "TestChore",
                        description: null,
                        isComplete: false
                    }]
                })
        })
    );
    const getItemSpy = jest.spyOn(Storage.prototype, 'getItem').mockReturnValue('p');
    ({ fetchChores, renderDashboard } = require("./dashboard"));
});

test("chores render", async () => {
    const { renderDashboard } = require("./dashboard.js");
    await renderDashboard();
    console.log(document.body.innerHTML);
    expect(document.querySelector("h3").textContent).toBe("TestChore");
});