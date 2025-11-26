<?php
session_start();

// Include database connection
include 'includes/db_connect.php';
include 'includes/header.php';

// Handle form submission
if ($_POST) {
    $name = $_POST['name'] ?? '';
    $email = $_POST['email'] ?? '';
    $phone = $_POST['phone'] ?? '';
    $address = $_POST['address'] ?? '';
    $city = $_POST['city'] ?? '';
    $zipcode = $_POST['zipcode'] ?? '';
    $payment_method = $_POST['payment_method'] ?? '';
    $order_items = json_decode($_POST['order_items'] ?? '[]', true);
    $total_amount = $_POST['total_amount'] ?? 0;
    
    // Basic validation
    $errors = [];
    if (empty($name)) $errors[] = "Name is required";
    if (empty($email)) $errors[] = "Email is required";
    if (empty($phone)) $errors[] = "Phone is required";
    if (empty($address)) $errors[] = "Address is required";
    if (empty($city)) $errors[] = "City is required";
    if (empty($zipcode)) $errors[] = "Zip code is required";
    if (empty($payment_method)) $errors[] = "Payment method is required";
    
    if (empty($errors)) {
        // Insert order into database
        $order_id = 'ORD' . time() . rand(100, 999);
        $status = 'pending';
        
        try {
            $stmt = $pdo->prepare("INSERT INTO orders (order_id, customer_name, email, phone, address, city, zipcode, payment_method, total_amount, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())");
            $stmt->execute([$order_id, $name, $email, $phone, $address, $city, $zipcode, $payment_method, $total_amount, $status]);
            
            // Insert order items
            foreach ($order_items as $item) {
                $stmt = $pdo->prepare("INSERT INTO order_items (order_id, item_name, quantity, price) VALUES (?, ?, ?, ?)");
                $stmt->execute([$order_id, $item['name'], $item['quantity'], $item['price']]);
            }
            
            // Clear cart
            echo "<script>localStorage.removeItem('cart');</script>";
            
            $success_message = "Order placed successfully! Order ID: " . $order_id;
        } catch (Exception $e) {
            $errors[] = "Error processing order: " . $e->getMessage();
        }
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Checkout - FoodieHub</title>
    <link rel="stylesheet" href="css/style.css">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
</head>
<body>
    <!-- Header -->
    <header class="header">
        <nav class="navbar">
            <div class="nav-brand">
                <h1><i class="fas fa-utensils"></i> FoodieHub</h1>
            </div>
            <div class="nav-menu">
                <a href="index.html" class="nav-link">Home</a>
                <a href="cart.html" class="nav-link">
                    <i class="fas fa-shopping-cart"></i> Cart (<span id="cart-count">0</span>)
                </a>
                <a href="login.php" class="nav-link">Login</a>
                <a href="signup.php" class="nav-link">Sign Up</a>
            </div>
            <div class="hamburger">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </nav>
    </header>

    <!-- Checkout Section -->
    <section class="checkout-section">
        <div class="container">
            <div class="checkout-header">
                <h2><i class="fas fa-credit-card"></i> Checkout</h2>
                <p>Complete your order</p>
            </div>

            <?php if (isset($success_message)): ?>
                <div class="success-message">
                    <i class="fas fa-check-circle"></i>
                    <h3>Order Placed Successfully!</h3>
                    <p><?php echo htmlspecialchars($success_message); ?></p>
                    <a href="index.html" class="btn-primary">Continue Shopping</a>
                </div>
            <?php else: ?>
                <div class="checkout-content">
                    <div class="checkout-form-container">
                        <form method="POST" class="checkout-form" id="checkout-form">
                            <div class="form-section">
                                <h3><i class="fas fa-user"></i> Contact Information</h3>
                                <div class="form-row">
                                    <div class="form-group">
                                        <label for="name">Full Name *</label>
                                        <input type="text" id="name" name="name" required value="<?php echo htmlspecialchars($_POST['name'] ?? ''); ?>">
                                    </div>
                                    <div class="form-group">
                                        <label for="email">Email *</label>
                                        <input type="email" id="email" name="email" required value="<?php echo htmlspecialchars($_POST['email'] ?? ''); ?>">
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="phone">Phone Number *</label>
                                    <input type="tel" id="phone" name="phone" required value="<?php echo htmlspecialchars($_POST['phone'] ?? ''); ?>">
                                </div>
                            </div>

                            <div class="form-section">
                                <h3><i class="fas fa-map-marker-alt"></i> Delivery Address</h3>
                                <div class="form-group">
                                    <label for="address">Street Address *</label>
                                    <input type="text" id="address" name="address" required value="<?php echo htmlspecialchars($_POST['address'] ?? ''); ?>">
                                </div>
                                <div class="form-row">
                                    <div class="form-group">
                                        <label for="city">City *</label>
                                        <input type="text" id="city" name="city" required value="<?php echo htmlspecialchars($_POST['city'] ?? ''); ?>">
                                    </div>
                                    <div class="form-group">
                                        <label for="zipcode">Zip Code *</label>
                                        <input type="text" id="zipcode" name="zipcode" required value="<?php echo htmlspecialchars($_POST['zipcode'] ?? ''); ?>">
                                    </div>
                                </div>
                            </div>

                            <div class="form-section">
                                <h3><i class="fas fa-credit-card"></i> Payment Method</h3>
                                <div class="payment-methods">
                                    <label class="payment-option">
                                        <input type="radio" name="payment_method" value="card" required>
                                        <i class="fas fa-credit-card"></i>
                                        <span>Credit/Debit Card</span>
                                    </label>
                                    <label class="payment-option">
                                        <input type="radio" name="payment_method" value="cash" required>
                                        <i class="fas fa-money-bill-wave"></i>
                                        <span>Cash on Delivery</span>
                                    </label>
                                    <label class="payment-option">
                                        <input type="radio" name="payment_method" value="paypal" required>
                                        <i class="fab fa-paypal"></i>
                                        <span>PayPal</span>
                                    </label>
                                </div>
                            </div>

                            <input type="hidden" name="order_items" id="order-items">
                            <input type="hidden" name="total_amount" id="total-amount">

                            <button type="submit" class="place-order-btn">
                                <i class="fas fa-check"></i> Place Order
                            </button>
                        </form>
                    </div>

                    <div class="order-summary">
                        <h3>Order Summary</h3>
                        <div class="order-items" id="order-items-summary">
                            <!-- Order items will be loaded dynamically -->
                        </div>
                        <div class="order-totals">
                            <div class="total-row">
                                <span>Subtotal:</span>
                                <span id="order-subtotal">$0.00</span>
                            </div>
                            <div class="total-row">
                                <span>Delivery Fee:</span>
                                <span>$2.99</span>
                            </div>
                            <div class="total-row">
                                <span>Tax:</span>
                                <span id="order-tax">$0.00</span>
                            </div>
                            <div class="total-row final">
                                <span>Total:</span>
                                <span id="order-total">$0.00</span>
                            </div>
                        </div>
                    </div>
                </div>
            <?php endif; ?>

            <?php if (!empty($errors)): ?>
                <div class="error-messages">
                    <h4>Please fix the following errors:</h4>
                    <ul>
                        <?php foreach ($errors as $error): ?>
                            <li><?php echo htmlspecialchars($error); ?></li>
                        <?php endforeach; ?>
                    </ul>
                </div>
            <?php endif; ?>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <h4>FoodieHub</h4>
                    <p>Delivering happiness, one meal at a time.</p>
                </div>
                <div class="footer-section">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="index.html">Home</a></li>
                        <li><a href="cart.html">Cart</a></li>
                        <li><a href="login.php">Login</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h4>Contact</h4>
                    <p>Email: support@foodiehub.com</p>
                    <p>Phone: (555) 123-4567</p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2024 FoodieHub. All rights reserved.</p>
            </div>
        </div>
    </footer>

    <script src="js/script.js"></script>
</body>
</html>
