const knapsack = require("./scheduler");

const depots = [
    { ID: 1, MechanicHours: 60 },
    { ID: 2, MechanicHours: 135 },
    { ID: 3, MechanicHours: 188 },
    { ID: 4, MechanicHours: 97 },
    { ID: 5, MechanicHours: 164 }
];

const tasks = [
    { TaskID: "9b97b275", Duration: 1, Impact: 2 },
    { TaskID: "2f3aaff5", Duration: 3, Impact: 7 },
    { TaskID: "da66f815", Duration: 4, Impact: 8 },
    { TaskID: "5055a04d", Duration: 3, Impact: 1 },
    { TaskID: "5b889249", Duration: 2, Impact: 5 }
];

depots.forEach((depot) => {
    const maxImpact = knapsack(
        tasks,
        depot.MechanicHours
    );

    console.log(
        `Depot ${depot.ID} -> Max Impact = ${maxImpact}`
    );
});