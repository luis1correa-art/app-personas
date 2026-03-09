// console.log('List of people');

// Defining an array of Person objects
const personas = [
    new Persona('Jackeline', 'Valencia'),
    new Persona('Karla', 'Lara'),
    new Persona('Sandra', 'Velandia'),
    new Persona('Sofia', 'Gomez'),
    new Persona('Santiago', 'Gomez')];

/**
 * Displays the list of people on the web page.
 * It iterates over the array of Person objects
 * and dynamically inserts <li> elements into the DOM.
 */
function mostrarPersonas(){
    console.log('Showing people...');

    // Variable to build the HTML list content
    let text = '';

    // Iterating through the array of people
    for (const person of personas) {
        console.log(person);

        // Adding each person's name to the list
        text += `<li>${person.nombre} ${person.apellido}</li>`;
    }

    // Updating the HTML content of the <ul> element
    document.getElementById('personas').innerHTML = text;
}

/**
 * Adds a new person to the array and updates the list.
 * It retrieves the values from the form inputs,
 * validates that they are not empty,
 * creates a new Person object,
 * and refreshes the displayed list.
 */
function agregarPersona(){
    console.log('Adding a new person...');

    // Accessing the form by its name attribute
    const forma = document.forms['forma'];

    // Accessing input fields by their name attribute
    const nombre = forma['nombre'];
    const apellido = forma['apellido'];

    // Validating that the input fields are not empty
    if(nombre.value !== '' && apellido.value !== ''){
        // Creating a new Person object using input values
        const persona = new Persona(nombre.value, apellido.value);
        console.log(persona);

        // Adding the new person to the array
        personas.push(persona);

        // Refreshing the list on the page
        mostrarPersonas();
    } else {
        console.log('There is no information to add');
    }
}
