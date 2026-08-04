// ================================
// Product Search
// ================================

const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("category");
const priceFilter = document.getElementById("price");
const sortFilter = document.getElementById("sort");

const container = document.querySelector(".product-container");

if (container) {

    let cards = Array.from(container.querySelectorAll(".product-card"));

    function filterProducts() {

        const searchValue = searchInput ? searchInput.value.toLowerCase() : "";
        const categoryValue = categoryFilter ? categoryFilter.value : "All Categories";
        const priceValue = priceFilter ? priceFilter.value : "Price";

        cards.forEach(card => {

            const name = card.dataset.name.toLowerCase();
            const category = card.dataset.category;
            const price = Number(card.dataset.price);

            let show = true;

            // Search

            if (!name.includes(searchValue)) {

                show = false;

            }

            // Category

            if (categoryValue !== "All Categories" &&
                category !== categoryValue) {

                show = false;

            }

            // Price

            if (priceValue === "Below $100" && price >= 100) {

                show = false;

            }

            if (priceValue === "$100 - $500" &&
                (price < 100 || price > 500)) {

                show = false;

            }

            if (priceValue === "$500 - $1000" &&
                (price < 500 || price > 1000)) {

                show = false;

            }

            if (priceValue === "Above $1000" &&
                price <= 1000) {

                show = false;

            }

            card.style.display = show ? "block" : "none";

        });

    }

    if (searchInput) {

        searchInput.addEventListener("keyup", filterProducts);

    }

    if (categoryFilter) {

        categoryFilter.addEventListener("change", filterProducts);

    }

    if (priceFilter) {

        priceFilter.addEventListener("change", filterProducts);

    }

    // ===================================
    // Sort Products
    // ===================================

    if (sortFilter) {

        sortFilter.addEventListener("change", () => {

            let sorted = [...cards];

            switch (sortFilter.value) {

                case "Name (A-Z)":

                    sorted.sort((a, b) =>
                        a.dataset.name.localeCompare(b.dataset.name)
                    );

                    break;

                case "Price Low-High":

                    sorted.sort((a, b) =>
                        Number(a.dataset.price) -
                        Number(b.dataset.price)
                    );

                    break;

                case "Price High-Low":

                    sorted.sort((a, b) =>
                        Number(b.dataset.price) -
                        Number(a.dataset.price)
                    );

                    break;

                case "Rating":

                    sorted.sort((a, b) =>
                        Number(b.dataset.rating) -
                        Number(a.dataset.rating)
                    );

                    break;

            }

            sorted.forEach(card => container.appendChild(card));

            cards = sorted;

            filterProducts();

        });

    }

}