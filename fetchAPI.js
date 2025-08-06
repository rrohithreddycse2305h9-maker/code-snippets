// fetchAPI.js
// Basic example of using the Fetch API to get data from a public API

// Fetch user data from JSONPlaceholder API
async function fetchUserData(userId) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const userData = await response.json();
        console.log('User Data:', userData);
        return userData;
    } catch (error) {
        console.error('Fetch error:', error);
    }
}

// Example usage
fetchUserData(1);
