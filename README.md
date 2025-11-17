# RobinsTransactionMo - Mobile Payment App

A responsive mobile web application for processing transactions with multiple payment methods and bank options.

## Features

✅ **User Registration & Authentication**
- Sign up with First Name, Last Name, Email, Password
- Password confirmation validation
- Login with email and password
- User data stored locally in browser

✅ **Payment Methods**
- Mobile Money
- Bank Transfer (Equity Bank, ABSA Bank, DFCUAS Bank)
- PayPal

✅ **Transaction Processing**
- Account/Card number input
- Transaction amount entry
- Detailed transaction descriptions
- Transaction confirmation alerts with summary

✅ **Mobile-First Design**
- Responsive layout optimized for mobile devices
- Green register button with hover effects
- Clean, modern UI with gradient headers
- Touch-friendly buttons and inputs

## Project Structure

```
RobinsTransactionMo/
├── index.html       # Main HTML file with all screens
├── styles.css       # Mobile-first responsive styles
├── app.js           # JavaScript logic and state management
└── README.md        # This file
```

## How to Use

### Quick Start

1. **Open in Browser**
   - Simply open `index.html` in any modern web browser
   - No server or dependencies required

2. **First Time Users**
   - Click the green "Register" button
   - Fill in First Name, Last Name, Email, Password
   - Confirm password and click "Register Now"
   - You'll see "Registration successful!" alert
   - Automatically redirected to login screen

3. **Existing Users**
   - Enter your email and password
   - Click "Login"
   - Proceed to the transaction screen

4. **Make a Transaction**
   - Select a payment method (Mobile Money, Bank, PayPal)
   - If Bank selected, choose from Equity, ABSA, or DFCUAS
   - Enter account or card number (min 8 characters)
   - Enter transaction amount
   - Add transaction details/description
   - Click "Process Transaction"
   - Confirm the transaction summary

5. **Logout**
   - Click the "Logout" button on the transaction screen
   - Returns to welcome screen

## Data Storage

- User data is stored in browser's **localStorage**
- Data persists across browser sessions
- No external database required
- Clear browser data to reset all users

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Testing Accounts

After registration, test with any credentials. Some pre-made test scenarios:

1. Register a new user account
2. Login multiple times
3. Test different payment methods
4. Try invalid inputs (empty fields, mismatched passwords)

## Customization

### Modify Banks
Edit the bank options in `index.html` (lines ~95-98):
```html
<option value="equity">Equity Bank</option>
<option value="absa">ABSA Bank</option>
<option value="dfcuas">DFCUAS Bank</option>
```

### Change Colors
Edit the gradient and colors in `styles.css`:
- Main gradient: `#667eea` and `#764ba2`
- Register button: `#10b981` (green)

### Adjust Layout
All responsive breakpoints are in `styles.css` media queries (lines 230+)

## Notes

- Passwords are stored in plain text (for demo only). In production, use proper hashing (bcrypt).
- This is a frontend-only demo. For real transactions, integrate with payment APIs.
- Transaction amounts are not actually processed—this is a UI/UX demonstration.

## Future Enhancements

- [ ] Backend API integration
- [ ] Payment gateway integration (Stripe, PayPal API)
- [ ] Transaction history
- [ ] Email verification
- [ ] Password recovery
- [ ] User profile management
- [ ] Transaction receipts/PDF export

## License

MIT
