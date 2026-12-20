/** A refusal with a code the caller and the tests can name. */
export class Refused extends Error {
    code;
    constructor(code, message) {
        super(message);
        this.code = code;
        this.name = "Refused";
    }
}
