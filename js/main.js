// main.js - JavaScript for the Medication Second Opinion app

// API base URL
const API_BASE_URL = 'http://localhost:3000/api';

// Check if user is logged in
document.addEventListener('DOMContentLoaded', function() {
    checkLoginStatus();
});

function checkLoginStatus() {
    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');
    
    if (token && userId) {
        // User is logged in
        document.getElementById('loginStatus').innerHTML = `
            <p>You are logged in.</p>
            <button class="btn btn-primary" onclick="window.location.href='profile.html'">View Profile</button>
            <button class="btn btn-outline-primary" onclick="logout()">Logout</button>
        `;
    }
}

function showLoginModal() {
    const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
    loginModal.show();
}

function showRegisterModal() {
    const registerModal = new bootstrap.Modal(document.getElementById('registerModal'));
    registerModal.show();
}

function login() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const errorElement = document.getElementById('loginError');
    
    // Reset error message
    errorElement.classList.add('d-none');
    
    // For demo purposes, we'll use a mock login
    // In a real app, this would call the API
    if (email === 'demo@example.com' && password === 'password') {
        // Store mock token and user ID
        localStorage.setItem('token', 'mock-token-12345');
        localStorage.setItem('userId', 'mock-user-12345');
        
        // Close modal and update UI
        bootstrap.Modal.getInstance(document.getElementById('loginModal')).hide();
        checkLoginStatus();
        
        // Redirect to profile page
        window.location.href = 'profile.html';
    } else {
        errorElement.textContent = 'Invalid email or password. Try demo@example.com / password';
        errorElement.classList.remove('d-none');
    }
    
    /* Uncomment this for real API integration
    fetch(`${API_BASE_URL}/users/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Login failed');
        }
        return response.json();
    })
    .then(data => {
        // Store token and user ID
        localStorage.setItem('token', data.token);
        localStorage.setItem('userId', data.userId);
        
        // Close modal and update UI
        bootstrap.Modal.getInstance(document.getElementById('loginModal')).hide();
        checkLoginStatus();
        
        // Redirect to profile page
        window.location.href = 'profile.html';
    })
    .catch(error => {
        errorElement.textContent = 'Invalid email or password';
        errorElement.classList.remove('d-none');
    });
    */
}

function register() {
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const firstName = document.getElementById('registerFirstName').value;
    const lastName = document.getElementById('registerLastName').value;
    const dateOfBirth = document.getElementById('registerDOB').value;
    const gender = document.getElementById('registerGender').value;
    const errorElement = document.getElementById('registerError');
    
    // Reset error message
    errorElement.classList.add('d-none');
    
    // For demo purposes, we'll use a mock registration
    // In a real app, this would call the API
    if (email && password && firstName && lastName && dateOfBirth && gender) {
        // Store mock token and user ID
        localStorage.setItem('token', 'mock-token-12345');
        localStorage.setItem('userId', 'mock-user-12345');
        
        // Store user info for demo
        localStorage.setItem('userFirstName', firstName);
        localStorage.setItem('userLastName', lastName);
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userDOB', dateOfBirth);
        localStorage.setItem('userGender', gender);
        
        // Close modal and update UI
        bootstrap.Modal.getInstance(document.getElementById('registerModal')).hide();
        checkLoginStatus();
        
        // Show success message and redirect
        alert('Registration successful! Please complete your profile.');
        window.location.href = 'profile.html';
    } else {
        errorElement.textContent = 'Please fill in all required fields.';
        errorElement.classList.remove('d-none');
    }
    
    /* Uncomment this for real API integration
    fetch(`${API_BASE_URL}/users/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            email,
            password,
            firstName,
            lastName,
            dateOfBirth,
            gender
        })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Registration failed');
        }
        return response.json();
    })
    .then(data => {
        // Store token and user ID
        localStorage.setItem('token', data.token);
        localStorage.setItem('userId', data.userId);
        
        // Close modal and update UI
        bootstrap.Modal.getInstance(document.getElementById('registerModal')).hide();
        checkLoginStatus();
        
        // Show success message and redirect
        alert('Registration successful! Please complete your profile.');
        window.location.href = 'profile.html';
    })
    .catch(error => {
        errorElement.textContent = 'Registration failed. Please try again.';
        errorElement.classList.remove('d-none');
    });
    */
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    checkLoginStatus();
    window.location.href = 'index.html';
}

// Helper function to get URL parameters
function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    var results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

// Helper function to format dates
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}
