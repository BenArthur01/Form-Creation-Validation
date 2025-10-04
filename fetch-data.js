//  Step 1: Create an Async Function
// I will start by defining a function that will handle the data fetching
// async lets you use await to pause and wait for data
async function fetchUserData() {
    // All your logic will go inside here
    
    // Step 2: Define the API URL
    const apiUrl = 'https://jsonplaceholder.typicode.com/users';

    // Step 3: Select container where data will appear
    // Using the getElementById to select the div where names will be displayed
    const dataContainer = document.getElementById('api-data');

    // Step 4: Fetch data using try-catch
    try {
        const response = await fetch(apiUrl);
        const users = await response.json();

        //Step 5: Clear the loading message
        dataContainer.innerHTML = '';

        //Step 6: Create & Append the userList
        //Loop through the data and build a list
        const userList = document.createElement('ul');

        users.forEach(user => {
            const listItem = document.createElement('li');
            listItem.textContent = user.name;
            userList.appendChild(listItem);
        })

        dataContainer.appendChild(userList);

    } catch (error) {
        dataContainer.innerHTML = '';
        dataContainer.textContent = 'Failed to load user data';
    }
}

// Invoke fetchUserData on DOMContentLoaded
// making sure to call the function when the page loads
document.addEventListener('DOMContentLoaded', fetchUserData);