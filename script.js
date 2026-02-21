const API_URL = 'http://localhost:3000/api/users';

// 1. Function to Fetch and Display Users
async function fetchUsers() {
    const response = await fetch(API_URL);
    const users = await response.json();
    
    const list = document.getElementById('userList');
    list.innerHTML = '';

    users.forEach(user => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span><strong>${user.name}</strong> (${user.email})</span>
            <button class="delete-btn" onclick="deleteUser('${user._id}')">Delete</button>
        `;
        list.appendChild(li);
    });
}

// 2. Function to Add User (POST)
async function addUser() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;

    const data = { name, email, phone };

    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });

    // Clear inputs and refresh list
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('phone').value = '';
    fetchUsers();
}

// 3. Function to Delete User (DELETE)
async function deleteUser(id) {
    await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });
    fetchUsers();
}

// Load users on startup
fetchUsers();