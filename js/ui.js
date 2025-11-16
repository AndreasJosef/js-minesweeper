export const createFieldElement = function createFieldElement(field){

    let button = document.createElement('button');
    
    button.id = `field-${field.x}-${field.y}`
    button.classList.add('minefield__field');

    button.setAttribute('data-state-open', field.isOpen);

    return button
}
