const info = document.querySelector("#search1");

        info.addEventListener("submit", async function(event) {
            event.preventDefault();

            const input = document.querySelector("#search");
            const input_name = input.value;

            const response = await fetch(
                `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(input_name)}`
            );

            const data = await response.json();

            console.log(data);

            const results = document.querySelector("#results");

            // Clear previous results
            results.innerHTML = "";

            // Display all TV shows
            data.forEach(tvShow => {

                const article = document.createElement("article");

                const name = tvShow.show.name;
                const url = tvShow.show.url;
                const image = tvShow.show.image?.medium;
                const summary = tvShow.show.summary;

                article.innerHTML = `
                    <h2>${name}</h2>
                    <a href="${url}" target="_blank">More information</a>
                    <br>
                    <img src="${image || ""}" alt="${name}">
                    <div>${summary || ""}</div>
                    <hr>
                `;

                results.appendChild(article);
            });
        });
   