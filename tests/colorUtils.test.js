const { formatColorResults } = require("../public/js/code.js");

test("formats multiple colors with line breaks", () => {
    const colors = ["Red", "Blue", "Green"];

    const result = formatColorResults(colors);

    expect(result).toBe("Red<br />\r\nBlue<br />\r\nGreen");
});

test("formats a single color without any line breaks", () => {
    const result = formatColorResults(["Purple"]);

    expect(result).toBe("Purple");
});