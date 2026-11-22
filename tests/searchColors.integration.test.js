const baseUrl = process.env.API_BASE_URL;

const integrationTest = baseUrl ? test : test.skip;

integrationTest("SearchColors API returns matching colors as JSON", async () => {
    const response = await fetch(`${baseUrl}/api/SearchColors.php`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            search: "Blue",
            userId: 1,
        }),
    });

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("application/json");

    const data = await response.json();

    expect(data).toHaveProperty("results");
    expect(data).toHaveProperty("error");

    expect(Array.isArray(data.results)).toBe(true);
    expect(data.results).toContain("Blue");
    expect(data.error).toBe("");
});