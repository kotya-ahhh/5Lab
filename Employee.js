export default class Employee {
    #salary; 
    #position; 
    #isActive;

    constructor(salary = 0, position = 'Unknown', isActive = true) {
        this.#salary = salary;
        this.#position = position;
        this.#isActive = isActive;
    }

    get salary() {
        return this.#salary;
    }
    set salary(val) {
        if (val >= 0) this.#salary = val;
    }

    get position() {
        return this.#position;
    }
    set position(val) {
        this.#position = val;
    }

    get isActive() {
        return this.#isActive;
    }
    set isActive(val) {
        this.#isActive = val;
    }

    #fireEmployee() {
        this.#isActive = false;
    }

    show() {
        console.log(`Salary: ${this.#salary}, Position: ${this.#position}, Active: ${this.#isActive}`);
    }

    delete() {
        for (let key in this) delete this[key];
        this.#fireEmployee();
    }

    copy() {
        return this;
    }

    static clone(obj) {
        return new Employee(obj.salary, obj.position, obj.isActive);
    }
}
