<?php
// Mazira - distributor enquiry form handler
// Sends each "Apply for Distributorship" form submission by email.

// TODO: set the email address that should receive distributor applications.
define('RECIPIENT_EMAIL', 'barkafoods@gmail.com');
// TODO: set a sender address on your own domain (many hosts reject mail without one).
define('SENDER_EMAIL', 'no-reply@yourdomain.com');

$back = 'distributor.html';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ' . $back . '#distributor');
    exit;
}

// Clean a single-line value: strip tags and line breaks (blocks email header injection)
function clean_line($key) {
    $v = isset($_POST[$key]) ? trim($_POST[$key]) : '';
    $v = strip_tags($v);
    $v = str_replace(array("\r", "\n", "%0a", "%0d"), ' ', $v);
    return substr($v, 0, 200);
}

$name       = clean_line('name');
$phone      = clean_line('phone');
$email      = clean_line('email');
$district   = clean_line('district');
$business   = clean_line('business');
$products   = clean_line('products');
$facilities = clean_line('facilities');
$message    = isset($_POST['message']) ? substr(strip_tags(trim($_POST['message'])), 0, 2000) : '';

// Required fields
if ($name === '' || $phone === '' || $district === '' || $business === '' || $products === '') {
    header('Location: ' . $back . '?distributor=failed#distributor');
    exit;
}

if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $email = '';
}

$subject = 'New Mazira Distributor Enquiry - ' . $name . ' (' . $district . ')';

$body  = "New distributor enquiry from the Mazira website\n";
$body .= "------------------------------------------------\n\n";
$body .= "Name:               " . $name . "\n";
$body .= "Phone / WhatsApp:   " . $phone . "\n";
$body .= "Email:              " . ($email !== '' ? $email : '-') . "\n";
$body .= "District / Area:    " . $district . "\n";
$body .= "Current business:   " . $business . "\n";
$body .= "Interested in:      " . $products . "\n";
$body .= "Vehicle/Warehouse:  " . ($facilities !== '' ? $facilities : '-') . "\n\n";
$body .= "Message:\n" . ($message !== '' ? $message : '-') . "\n";

$headers  = "From: Mazira Website <" . SENDER_EMAIL . ">\r\n";
if ($email !== '') {
    $headers .= "Reply-To: " . $email . "\r\n";
}
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

$sent = mail(RECIPIENT_EMAIL, $subject, $body, $headers);

header('Location: ' . $back . '?distributor=' . ($sent ? 'sent' : 'failed') . '#distributor');
exit;
