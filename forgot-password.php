<?php
session_start();
$message = "";

$conn = new mysqli("localhost", "root", "", "vms");

if (isset($_POST['submit'])) {
    $email = $_POST['email'];

    $result = $conn->query("SELECT * FROM users WHERE email='$email'");

    if ($result->num_rows > 0) {
        $token = bin2hex(random_bytes(50));
        $expiry = date("Y-m-d H:i:s", strtotime("+1 hour"));

        $conn->query("UPDATE users SET reset_token='$token', token_expiry='$expiry' WHERE email='$email'");

        $resetLink = "http://localhost/reset_password.php?token=$token";

        $message = "<div class='alert alert-success'>Reset link generated. <br><a href='$resetLink'>Click here (demo)</a></div>";
    } else {
        $message = "<div class='alert alert-danger'>Email not found!</div>";
    }
}
?>

<!DOCTYPE html>
<html>
<head>
<title>Forgot Password</title>
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
</head>

<body class="bg-light">

<div class="container mt-5">
  <div class="row justify-content-center">
    <div class="col-md-4 p-4 bg-white shadow rounded">

      <h4 class="text-center mb-3">Forgot Password</h4>

      <?php echo $message; ?>

      <form method="POST">
        <input type="email" name="email" class="form-control mb-3" placeholder="Enter your email" required>
        <button class="btn btn-warning w-100" name="submit">Send Reset Link</button>
      </form>

      <p class="text-center mt-3">
        <a href="login.html">Back to Login</a>
      </p>

    </div>
  </div>
</div>

</body>
</html>