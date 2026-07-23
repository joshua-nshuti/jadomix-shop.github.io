const productsGrid = document.getElementById("products-grid");

function displayProducts(productsToDisplay) {

    if (!productsGrid) {
        return;
    }

    productsGrid.innerHTML = "";

    productsToDisplay.forEach(function(product) {

        const productCard = document.createElement("article");

        productCard.classList.add("product-card");

        productCard.innerHTML = `
            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <h3>
                ${product.name}
            </h3>

            <p class="product-price">
                ${product.price}
            </p>
        `;

        productsGrid.appendChild(productCard);

    });

}


if (productsGrid) {

    displayProducts(products);

}

const filterButtons =
    document.querySelectorAll(".filter-btn");


filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedCategory =
            button.dataset.category;


        filterButtons.forEach(function(btn) {

            btn.classList.remove("active");

        });


        button.classList.add("active");


        if (selectedCategory === "all") {

            displayProducts(products);

        } else {

            const filteredProducts =
                products.filter(function(product) {

                    return product.category === selectedCategory;

                });


            displayProducts(filteredProducts);

        }

    });

});


/* ========================================
   SERVICES RENDERING
======================================== */

const servicesGrid =
    document.getElementById("services-grid");


function displayServices(servicesToDisplay) {

    if (!servicesGrid) {
        return;
    }


    servicesGrid.innerHTML = "";


    servicesToDisplay.forEach(function(service) {

        const serviceCard =
            document.createElement("article");


        serviceCard.classList.add("service-card");


        serviceCard.innerHTML = `

            <div class="service-icon">
                ⚡
            </div>

            <h3>
                ${service.name}
            </h3>

            <p class="service-category">
                ${service.category}
            </p>

            <p>
                ${service.description}
            </p>

        `;


        servicesGrid.appendChild(serviceCard);

    });

}


if (servicesGrid) {

    displayServices(services);

}

const menuToggle =
    document.getElementById("menu-toggle");

const mainNavigation =
    document.querySelector(".main-navigation");


if (menuToggle && mainNavigation) {

    menuToggle.addEventListener("click", function() {

        mainNavigation.classList.toggle("active");

    });

}