# Food Delivery App

A modern, responsive food delivery application built with HTML5, CSS3, JavaScript, and PHP. This app provides a complete food ordering experience with restaurant listings, menu browsing, shopping cart functionality, and checkout process.

## Features

### 🏠 Home Page (index.html)
- Restaurant listings with ratings and delivery information
- Search functionality for restaurants and cuisines
- Category filters (Pizza, Burgers, Asian, Desserts, etc.)
- Responsive grid layout
- Modern hero section with search bar

### 🍽️ Restaurant Details (restaurant.html)
- Detailed restaurant information
- Menu categories and items
- Add to cart functionality
- Real-time cart sidebar
- Quantity controls for menu items

### 🛒 Shopping Cart (cart.html)
- View all cart items
- Update quantities
- Remove items
- Order summary with totals
- Proceed to checkout

### 💳 Checkout (checkout.php)
- Customer information form
- Delivery address form
- Payment method selection
- Order summary
- PHP form processing
- Order confirmation

### 🔐 Authentication
- **Login (login.php)**: User authentication with email/password
- **Sign Up (signup.php)**: New user registration
- Session management
- Password validation

## Project Structure

```
food-delivery-app/
├── index.html              # Home page
├── restaurant.html         # Restaurant details page
├── cart.html              # Shopping cart page
├── checkout.php           # Checkout page
├── login.php              # Login page
├── signup.php             # Registration page
├── logout.php             # Logout handler
├── css/
│   └── style.css          # Main stylesheet
├── js/
│   └── script.js          # JavaScript functionality
├── images/
│   └── README.md          # Image documentation
├── data/
│   └── restaurants.json   # Restaurant and menu data
└── includes/
    ├── db_connect.php     # Database connection
    └── header.php         # Common functions and utilities
```

## Technologies Used

### Frontend
- **HTML5**: Semantic markup and modern structure
- **CSS3**: Responsive design with Flexbox and Grid
- **JavaScript**: Interactive functionality and cart management
- **Font Awesome**: Icons for UI elements

### Backend
- **PHP**: Server-side processing and form handling
- **MySQL**: Database for user accounts and orders
- **PDO**: Secure database interactions

### Features
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Local Storage**: Cart persistence across sessions
- **Modern UI**: Clean, minimal design with smooth animations
- **Form Validation**: Client-side and server-side validation
- **Session Management**: User authentication and cart handling

## Installation & Setup

### Prerequisites
- Web server (Apache/Nginx)
- PHP 7.4 or higher
- MySQL 5.7 or higher
- Modern web browser

### Setup Instructions

1. **Clone/Download the project**
   ```bash
   git clone <repository-url>
   cd food-delivery-app
   ```

2. **Configure Database**
   - Create a MySQL database named `food_delivery_app`
   - Update database credentials in `includes/db_connect.php`
   - The app will automatically create tables on first run

3. **Set up Web Server**
   - Place files in your web server directory
   - Ensure PHP is enabled
   - Configure virtual host if needed

4. **Test the Application**
   - Open `index.html` in your browser
   - Test all functionality including cart and checkout

### Database Configuration

Update the database connection settings in `includes/db_connect.php`:

```php
$host = 'localhost';
$dbname = 'food_delivery_app';
$username = 'your_username';
$password = 'your_password';
```

## Usage

### For Users
1. **Browse Restaurants**: Visit the home page to see available restaurants
2. **Search & Filter**: Use the search bar or category filters to find specific cuisines
3. **View Menu**: Click on a restaurant to see its menu items
4. **Add to Cart**: Add items to your cart with quantity controls
5. **Checkout**: Review your order and complete the checkout process
6. **Account**: Create an account or login for order tracking

### For Developers
- **Cart Management**: Uses localStorage for persistence
- **Responsive Design**: Mobile-first approach with breakpoints
- **Form Handling**: PHP processes forms with validation
- **Database**: Automatic table creation and sample data

## API/Data Structure

### Restaurants JSON Structure
```json
{
  "id": 1,
  "name": "Restaurant Name",
  "cuisine": "Cuisine Type",
  "rating": 4.5,
  "deliveryTime": "25-35 min",
  "deliveryFee": 2.99,
  "image": "🍕",
  "description": "Restaurant description",
  "menu": {
    "Category": [
      {
        "id": 1,
        "name": "Item Name",
        "description": "Item description",
        "price": 12.99
      }
    ]
  }
}
```

### Cart Structure
```javascript
[
  {
    "id": 1,
    "name": "Item Name",
    "price": 12.99,
    "image": "🍕",
    "quantity": 2
  }
]
```

## Customization

### Adding New Restaurants
1. Edit `data/restaurants.json`
2. Add restaurant object with menu items
3. Use emoji or image URLs for restaurant images

### Styling Changes
- Modify `css/style.css` for visual changes
- Update color scheme by changing CSS variables
- Add new animations or effects

### Functionality Extensions
- Add payment gateway integration
- Implement order tracking
- Add restaurant admin panel
- Include user reviews and ratings

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Security Features

- **Input Sanitization**: All user inputs are sanitized
- **SQL Injection Prevention**: Uses PDO prepared statements
- **XSS Protection**: Output is properly escaped
- **Session Security**: Secure session handling
- **Form Validation**: Both client and server-side validation

## Performance Optimizations

- **Minified CSS**: Optimized stylesheet
- **Efficient JavaScript**: Event delegation and optimized DOM manipulation
- **Image Optimization**: Uses emoji icons for fast loading
- **Responsive Images**: Proper sizing for different devices
- **Caching**: LocalStorage for cart persistence

## Future Enhancements

- [ ] Real payment gateway integration
- [ ] Order tracking system
- [ ] Restaurant admin dashboard
- [ ] User reviews and ratings
- [ ] Push notifications
- [ ] Multi-language support
- [ ] Advanced search filters
- [ ] Loyalty program
- [ ] Delivery tracking
- [ ] Mobile app development

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For support or questions:
- Email: support@foodiehub.com
- Phone: (555) 123-4567

## Changelog

### Version 1.0.0
- Initial release
- Complete food delivery functionality
- Responsive design
- User authentication
- Shopping cart system
- Checkout process
- Database integration

---

**FoodieHub** - Delivering happiness, one meal at a time! 🍕🍔🍣
