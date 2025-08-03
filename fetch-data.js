// Define the asynchronous function to fetch user data
async function fetchUserData() {
    // Define the API URL
    const apiUrl = 'https://jsonplaceholder.typicode.com/users';
    
    // Select the container element where we will display the data
    const dataContainer = document.getElementById('api-data');
    
    // Handle the fetching process with try-catch block
    try {
        // Clear the loading message
        dataContainer.innerHTML = '';

        // Fetch data from the API and parse it to JSON
        const response = await fetch(apiUrl);
        const users = await response.json();
        
        // Create a <ul> element to display the user names
        const userList = document.createElement('ul');
        
        // Loop through each user and create an <li> for each name
        users.forEach(user => {
            const listItem = document.createElement('li');
            listItem.textContent = user.name;  // Display the name
            userList.appendChild(listItem);
        });

        // Append the user list to the container
        dataContainer.appendChild(userList);

    } catch (error) {
        // Handle any errors by updating the UI
        dataContainer.innerHTML = 'Failed to load user data.';
        console.error('Error fetching user data:', error);
    }
}

// Invoke the fetchUserData function when the DOM content is loaded
document.addEventListener('DOMContentLoaded', fetchUserData);
