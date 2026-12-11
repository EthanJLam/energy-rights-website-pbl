
/* ==========================================
   THE RIGHT TO POWER
   INTERACTIVE JAVASCRIPT
========================================== */


/* 1. LAST KILOWATT CALCULATIONS */

const originalDemand = 46;

const reducedDemand = 38;

const powerReduction =
    originalDemand - reducedDemand;

const percentageReduction =
    (powerReduction / originalDemand) * 100;

const remainingPercentage =
    (reducedDemand / originalDemand) * 100;


console.log("LAST KILOWATT INVESTIGATION");

console.log(
    "Original demand:",
    originalDemand,
    "kW"
);

console.log(
    "Reduced demand:",
    reducedDemand,
    "kW"
);

console.log(
    "Power reduction:",
    powerReduction,
    "kW"
);

console.log(
    "Percentage reduction:",
    percentageReduction.toFixed(2) + "%"
);

console.log(
    "Remaining demand:",
    remainingPercentage.toFixed(2) + "%"
);


/* 2. ENERGY SAVINGS CALCULATOR */

function calculateEnergySavings(hours) {

    const originalEnergy =
        originalDemand * hours;

    const reducedEnergy =
        reducedDemand * hours;

    const energyDifference =
        originalEnergy - reducedEnergy;

    return {

        original: originalEnergy,

        reduced: reducedEnergy,

        saved: energyDifference

    };

}


/* Example: Calculate savings over one hour */

const oneHourSavings =
    calculateEnergySavings(1);


console.log("ONE HOUR EXAMPLE");

console.log(
    "Original energy:",
    oneHourSavings.original,
    "kWh"
);

console.log(
    "Reduced energy:",
    oneHourSavings.reduced,
    "kWh"
);

console.log(
    "Energy difference:",
    oneHourSavings.saved,
    "kWh"
);


/* 3. CREATE AN INTERACTIVE DEMAND CHART */

const mathSection =
    document.getElementById("math");


if (mathSection && typeof Chart !== "undefined") {

    const chartContainer =
        document.createElement("div");

    chartContainer.className =
        "chart-container";

    chartContainer.style.margin = "35px 0";

    chartContainer.innerHTML = `

        <h3>Comparing Electricity Demand</h3>

        <p>
            Original demand compared with the reduced
            demand from our Last Kilowatt investigation.
        </p>

        <canvas id="demandChart"></canvas>

        <small>
            Source: Our group's Last Kilowatt investigation.
            Values represent the 46 kW and 38 kW
            measurements discussed in the project.
        </small>

    `;


    const mathPanel =
        mathSection.querySelector(".math-panel");


    if (mathPanel) {

        mathPanel.insertAdjacentElement(
            "afterend",
            chartContainer
        );

    }


    const chartCanvas =
        document.getElementById("demandChart");


    new Chart(chartCanvas, {

        type: "bar",

        data: {

            labels: [

                "Original Demand",

                "Reduced Demand"

            ],

            datasets: [{

                label: "Electricity Demand (kW)",

                data: [

                    originalDemand,

                    reducedDemand

                ],

                backgroundColor: [

                    "#8c9dad",

                    "#c9a96e"

                ],

                borderRadius: 8,

                borderSkipped: false

            }]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    display: false

                },

                tooltip: {

                    callbacks: {

                        label: function(context) {

                            return context.parsed.y + " kW";

                        }

                    }

                }

            },

            scales: {

                y: {

                    beginAtZero: true,

                    title: {

                        display: true,

                        text: "Power Demand (kW)"

                    }

                }

            }

        }

    });

}


/* 4. NAVIGATION */

const navigationLinks =
    document.querySelectorAll(".navbar nav a");


navigationLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(
            link.getAttribute("href")
        );


        if (target) {

            event.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

            history.replaceState(

                null,

                "",

                link.getAttribute("href")

            );

        }

    });

});


/* 5. WEBSITE LOAD CONFIRMATION */

window.addEventListener("load", function() {

    console.log(
        "The Right to Power website loaded successfully."
    );

    console.log(
        "Interactive demand chart initialized."
    );

    console.log(
        "All website calculations completed."
    );

});
