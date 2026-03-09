// console.log('Class Person');

/**
 * Class representing a Person.
 * It encapsulates the person's first name and last name
 * using private-style properties (_nombre, _apellido).
 */
class Persona {

    /**
     * Creates a new Person instance.
     * @param {string} nombre - The person's first name
     * @param {string} apellido - The person's last name
     */
    constructor(nombre, apellido){
        this._nombre = nombre;
        this._apellido = apellido;
    }

    /**
     * Gets the person's first name.
     * @returns {string} The person's first name
     */
    get nombre(){
        return this._nombre;
    }

    /**
     * Sets the person's first name.
     * @param {string} nombre - The new first name
     */
    set nombre(nombre){
        this._nombre = nombre;
    }

    /**
     * Gets the person's last name.
     * @returns {string} The person's last name
     */
    get apellido(){
        return this._apellido;
    }

    /**
     * Sets the person's last name.
     * @param {string} apellido - The new last name
     */
    set apellido(apellido){
        this._apellido = apellido;
    }
}
