const form = document.querySelector("form");

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const input = document.querySelector("input");
    const value_from_input = input.value;

    const response = await fetch(
        `https://api.tvmaze.com/search/shows?q=${value_from_input}`
    );

    const data = await response.json();

    console.log(data);
});