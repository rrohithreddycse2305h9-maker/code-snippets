// dom-manipulation.js
// Basic DOM manipulation examples

// Change text content of an element by ID
function changeTextById(id, newText) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = newText;
    }
}

// Add a new list item to a ul by ID
function addListItem(ulId, itemText) {
    const ul = document.getElementById(ulId);
    if (ul) {
        const li = document.createElement('li');
        li.textContent = itemText;
        ul.appendChild(li);
    }
}

// Toggle visibility of an element by ID
function toggleVisibility(id) {
    const element = document.getElementById(id);
    if (element) {
        if (element.style.display === 'none') {
            element.style.display = '';
        } else {
            element.style.display = 'none';
        }
    }
}
