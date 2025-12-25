import Worker from "./Worker.js";

const workers = [
    new Worker(1200, "Developer", true, "IT"),
    new Worker(900, "Designer", true, "Art")
];

workers.forEach(w => w.show());
