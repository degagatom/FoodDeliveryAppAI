<?php
// Common header functions and utilities

// Start session if not already started
if (session_status() == PHP_SESSION_NONE) {
    session_start();
}

// Function to sanitize input
function sanitizeInput($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data);
    return $data;
}

// Function to validate email
function validateEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

// Function to validate phone number
function validatePhone($phone) {
    return preg_match('/^[\+]?[1-9][\d]{0,15}$/', str_replace(' ', '', $phone));
}

// Function to generate order ID
function generateOrderId() {
    return 'ORD' . time() . rand(100, 999);
}

// Function to format currency
function formatCurrency($amount) {
    return '$' . number_format($amount, 2);
}

// Function to get user info from session
function getCurrentUser() {
    if (isset($_SESSION['user_id'])) {
        return [
            'id' => $_SESSION['user_id'],
            'name' => $_SESSION['user_name'] ?? '',
            'email' => $_SESSION['user_email'] ?? ''
        ];
    }
    return null;
}

// Function to check if user is logged in
function isLoggedIn() {
    return isset($_SESSION['user_id']);
}

// Function to redirect if not logged in
function requireLogin($redirectTo = 'login.php') {
    if (!isLoggedIn()) {
        header("Location: $redirectTo");
        exit;
    }
}

// Function to logout user
function logoutUser() {
    session_destroy();
    header('Location: index.html');
    exit;
}

// Function to display flash messages
function setFlashMessage($type, $message) {
    $_SESSION['flash'][$type] = $message;
}

function getFlashMessage($type) {
    if (isset($_SESSION['flash'][$type])) {
        $message = $_SESSION['flash'][$type];
        unset($_SESSION['flash'][$type]);
        return $message;
    }
    return null;
}

// Function to display flash messages HTML
function displayFlashMessages() {
    $html = '';
    
    $success = getFlashMessage('success');
    if ($success) {
        $html .= '<div class="success-message"><i class="fas fa-check-circle"></i>' . htmlspecialchars($success) . '</div>';
    }
    
    $error = getFlashMessage('error');
    if ($error) {
        $html .= '<div class="error-message"><i class="fas fa-exclamation-circle"></i>' . htmlspecialchars($error) . '</div>';
    }
    
    $info = getFlashMessage('info');
    if ($info) {
        $html .= '<div class="info-message"><i class="fas fa-info-circle"></i>' . htmlspecialchars($info) . '</div>';
    }
    
    return $html;
}

// Function to get cart count from session
function getCartCount() {
    if (isset($_SESSION['cart'])) {
        return array_sum(array_column($_SESSION['cart'], 'quantity'));
    }
    return 0;
}

// Function to get cart total
function getCartTotal() {
    if (isset($_SESSION['cart'])) {
        $total = 0;
        foreach ($_SESSION['cart'] as $item) {
            $total += $item['price'] * $item['quantity'];
        }
        return $total;
    }
    return 0;
}

// Function to add item to cart (session-based)
function addToCartSession($itemId, $itemName, $price, $image, $quantity = 1) {
    if (!isset($_SESSION['cart'])) {
        $_SESSION['cart'] = [];
    }
    
    $existingItem = null;
    foreach ($_SESSION['cart'] as $key => $item) {
        if ($item['id'] == $itemId) {
            $existingItem = $key;
            break;
        }
    }
    
    if ($existingItem !== null) {
        $_SESSION['cart'][$existingItem]['quantity'] += $quantity;
    } else {
        $_SESSION['cart'][] = [
            'id' => $itemId,
            'name' => $itemName,
            'price' => $price,
            'image' => $image,
            'quantity' => $quantity
        ];
    }
}

// Function to remove item from cart (session-based)
function removeFromCartSession($itemId) {
    if (isset($_SESSION['cart'])) {
        foreach ($_SESSION['cart'] as $key => $item) {
            if ($item['id'] == $itemId) {
                unset($_SESSION['cart'][$key]);
                $_SESSION['cart'] = array_values($_SESSION['cart']); // Re-index array
                break;
            }
        }
    }
}

// Function to update cart item quantity (session-based)
function updateCartQuantitySession($itemId, $quantity) {
    if (isset($_SESSION['cart'])) {
        foreach ($_SESSION['cart'] as $key => $item) {
            if ($item['id'] == $itemId) {
                if ($quantity <= 0) {
                    removeFromCartSession($itemId);
                } else {
                    $_SESSION['cart'][$key]['quantity'] = $quantity;
                }
                break;
            }
        }
    }
}

// Function to clear cart (session-based)
function clearCartSession() {
    unset($_SESSION['cart']);
}

// Function to get cart items (session-based)
function getCartItemsSession() {
    return $_SESSION['cart'] ?? [];
}

// Common navigation items
function getNavigationItems() {
    $items = [
        ['url' => 'index.html', 'text' => 'Home', 'icon' => 'fas fa-home'],
        ['url' => 'cart.html', 'text' => 'Cart', 'icon' => 'fas fa-shopping-cart', 'count' => getCartCount()]
    ];
    
    if (isLoggedIn()) {
        $user = getCurrentUser();
        $items[] = ['url' => '#', 'text' => 'Welcome, ' . $user['name'], 'icon' => 'fas fa-user'];
        $items[] = ['url' => 'logout.php', 'text' => 'Logout', 'icon' => 'fas fa-sign-out-alt'];
    } else {
        $items[] = ['url' => 'login.php', 'text' => 'Login', 'icon' => 'fas fa-sign-in-alt'];
        $items[] = ['url' => 'signup.php', 'text' => 'Sign Up', 'icon' => 'fas fa-user-plus'];
    }
    
    return $items;
}

// Function to generate breadcrumbs
function generateBreadcrumbs($currentPage) {
    $breadcrumbs = [
        ['url' => 'index.html', 'text' => 'Home']
    ];
    
    switch ($currentPage) {
        case 'restaurant':
            $breadcrumbs[] = ['text' => 'Restaurant Details'];
            break;
        case 'cart':
            $breadcrumbs[] = ['text' => 'Shopping Cart'];
            break;
        case 'checkout':
            $breadcrumbs[] = ['url' => 'cart.html', 'text' => 'Cart'];
            $breadcrumbs[] = ['text' => 'Checkout'];
            break;
        case 'login':
            $breadcrumbs[] = ['text' => 'Login'];
            break;
        case 'signup':
            $breadcrumbs[] = ['text' => 'Sign Up'];
            break;
    }
    
    return $breadcrumbs;
}

// Function to get page title
function getPageTitle($page) {
    $titles = [
        'index' => 'FoodieHub - Food Delivery',
        'restaurant' => 'Restaurant Details - FoodieHub',
        'cart' => 'Shopping Cart - FoodieHub',
        'checkout' => 'Checkout - FoodieHub',
        'login' => 'Login - FoodieHub',
        'signup' => 'Sign Up - FoodieHub'
    ];
    
    return $titles[$page] ?? 'FoodieHub - Food Delivery';
}

// Function to include common meta tags
function getMetaTags() {
    return '
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Order delicious food from your favorite restaurants with FoodieHub. Fast delivery, great prices, and amazing food!">
    <meta name="keywords" content="food delivery, restaurant, online ordering, food, delivery">
    <meta name="author" content="FoodieHub">
    <meta property="og:title" content="FoodieHub - Food Delivery">
    <meta property="og:description" content="Order delicious food from your favorite restaurants">
    <meta property="og:type" content="website">
    <link rel="icon" type="image/x-icon" href="favicon.ico">
    ';
}

// Function to get common CSS and JS includes
function getCommonIncludes() {
    return '
    <link rel="stylesheet" href="css/style.css">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.6.0/jquery.min.js"></script>
    <script src="js/script.js"></script>
    ';
}

// Function to log errors
function logError($message, $file = '', $line = '') {
    $logMessage = date('Y-m-d H:i:s') . " - Error: $message";
    if ($file) $logMessage .= " in $file";
    if ($line) $logMessage .= " on line $line";
    $logMessage .= "\n";
    
    error_log($logMessage, 3, 'error.log');
}

// Function to send email (placeholder)
function sendEmail($to, $subject, $message, $headers = '') {
    // This is a placeholder function
    // In a real application, you would use PHPMailer or similar
    return mail($to, $subject, $message, $headers);
}

// Function to generate CSRF token
function generateCSRFToken() {
    if (!isset($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

// Function to validate CSRF token
function validateCSRFToken($token) {
    return isset($_SESSION['csrf_token']) && hash_equals($_SESSION['csrf_token'], $token);
}

// Function to escape output
function e($string) {
    return htmlspecialchars($string, ENT_QUOTES, 'UTF-8');
}

// Function to format date
function formatDate($date, $format = 'M j, Y') {
    return date($format, strtotime($date));
}

// Function to format datetime
function formatDateTime($datetime, $format = 'M j, Y g:i A') {
    return date($format, strtotime($datetime));
}
?>
