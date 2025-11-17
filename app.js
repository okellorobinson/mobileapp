// Storage key for users
const USERS_STORAGE_KEY = 'robins_transaction_users';
const CURRENT_USER_KEY = 'robins_current_user';

// Initialize users storage
function initializeUsers() {
    if (!localStorage.getItem(USERS_STORAGE_KEY)) {
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify([]));
    }
}

// Get all users
function getAllUsers() {
    const users = localStorage.getItem(USERS_STORAGE_KEY);
    return users ? JSON.parse(users) : [];
}

// Save user to storage
function saveUser(user) {
    const users = getAllUsers();
    users.push(user);
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

// Check if email exists
function emailExists(email) {
    const users = getAllUsers();
    return users.some(user => user.email === email);
}

// Find user by email
function findUserByEmail(email) {
    const users = getAllUsers();
    return users.find(user => user.email === email);
}

// Set current logged-in user
function setCurrentUser(user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
}

// Get current logged-in user
function getCurrentUser() {
    const user = localStorage.getItem(CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
}

// Clear current user (logout)
function clearCurrentUser() {
    localStorage.removeItem(CURRENT_USER_KEY);
}

// Screen navigation functions
function hideAllScreens() {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
}

function showScreen(screenId) {
    hideAllScreens();
    document.getElementById(screenId).classList.add('active');
}

function showWelcomeScreen() {
    showScreen('welcomeScreen');
}

function showRegistrationScreen() {
    showScreen('registrationScreen');
}

function showLoginScreen() {
    showScreen('loginScreen');
}

function showTransactionScreen() {
    showScreen('transactionScreen');
}

// Registration form handler
document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // Validation
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
        alert('Please fill in all fields');
        return;
    }

    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }

    if (password.length < 6) {
        alert('Password must be at least 6 characters');
        return;
    }

    if (emailExists(email)) {
        alert('Email already registered. Please login instead.');
        showLoginScreen();
        return;
    }

    // Create user object
    const newUser = {
        id: Date.now(),
        firstName,
        lastName,
        email,
        password,
        createdAt: new Date().toISOString()
    };

    // Save user
    saveUser(newUser);

    // Show success alert
    alert('Registration successful! Please login with your credentials.');

    // Clear form
    document.getElementById('signupForm').reset();

    // Navigate to login
    showLoginScreen();
});

// Login form handler
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const emailOrUsername = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!emailOrUsername || !password) {
        alert('Please enter email and password');
        return;
    }

    // Find user by email
    const user = findUserByEmail(emailOrUsername);

    if (!user) {
        alert('User not found. Please sign up first.');
        return;
    }

    if (user.password !== password) {
        alert('Incorrect password');
        return;
    }

    // Set current user and show transaction screen
    setCurrentUser(user);
    document.getElementById('loginForm').reset();
    showTransactionScreen();
});

// Payment method change handler
document.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
    radio.addEventListener('change', function() {
        const bankSection = document.getElementById('bankSection');
        if (this.value === 'bank') {
            bankSection.style.display = 'block';
        } else {
            bankSection.style.display = 'none';
        }
    });
});

// Transaction submission handler
document.getElementById('submitTransaction').addEventListener('click', function() {
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked');
    const accountNumber = document.getElementById('accountNumber').value.trim();
    const amount = document.getElementById('amount').value.trim();
    const description = document.getElementById('description').value.trim();

    if (!paymentMethod) {
        alert('Please select a payment method');
        return;
    }

    if (!accountNumber) {
        alert('Please enter account or card number');
        return;
    }

    if (!amount || parseFloat(amount) <= 0) {
        alert('Please enter a valid amount');
        return;
    }

    if (!description) {
        alert('Please enter transaction details');
        return;
    }

    // Validate account number format (basic)
    if (accountNumber.length < 8) {
        alert('Account/Card number must be at least 8 characters');
        return;
    }

    // Build transaction summary
    const currentUser = getCurrentUser();
    const bankName = paymentMethod.value === 'bank' ? 
        (document.getElementById('bankSelect').value || 'Not specified') : 
        paymentMethod.value.toUpperCase();

    const transactionSummary = `
Transaction Successful!

User: ${currentUser.firstName} ${currentUser.lastName}
Payment Method: ${bankName}
Amount: ${amount}
Account: ****${accountNumber.slice(-4)}
Details: ${description}

Transaction ID: ${Date.now()}
Date: ${new Date().toLocaleString()}

Thank you for using RobinsTransactionMo!
    `;

    alert(transactionSummary);

    // Clear form
    document.getElementById('accountNumber').value = '';
    document.getElementById('amount').value = '';
    document.getElementById('description').value = '';
    document.querySelector('input[name="paymentMethod"]').checked = false;
    document.getElementById('bankSelect').value = '';
    document.getElementById('bankSection').style.display = 'none';
});

// Logout function
function logout() {
    clearCurrentUser();
    showWelcomeScreen();
    // Clear all forms
    document.getElementById('signupForm').reset();
    document.getElementById('loginForm').reset();
    document.getElementById('accountNumber').value = '';
    document.getElementById('amount').value = '';
    document.getElementById('description').value = '';
}

// Register button click handler
document.getElementById('registerBtn').addEventListener('click', function() {
    showRegistrationScreen();
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeUsers();

    // Check if user is already logged in
    const currentUser = getCurrentUser();
    if (currentUser) {
        showTransactionScreen();
    } else {
        showWelcomeScreen();
    }
});
