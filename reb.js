import Employee from "./Employee.js";

export default class Worker extends Employee {
    #department;

    constructor(salary, position, isActive, department = "General") {
        super(salary, position, isActive);
        this.#department = department;
    }

    get department() {
        return this.#department;
    }
    set department(val) {
        this.#department = val;
    }

    show() {
        super.show();
        console.log(`Department: ${this.#department}`);
    }

    delete() {
        super.delete();
        this.#department = null;
    }

    copy() {
        return this;
    }

    static clone(obj) {
        return new Worker(obj.salary, obj.position, obj.isActive, obj.department);
    }
}
