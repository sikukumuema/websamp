<?php
$message = "";
$conn = new mysqli("localhost", "root", "", "vms");

if (!isset($_GET['token'])) {
    die("Invalid access!");
}

$token = $_GET['token'];

$result = $conn->query("SELECT * FROM users WHERE reset_token='$token' AND token_expiry > NOW()");

if ($result->num_rows == 0) {
    die("Token expired or invalid!");
}

if (isset($_POST['reset'])) {
    $password = password_hash($_POST['password'], PASSWORD_DEFAULT);

    $conn->query("UPDATE users 
                  SET password='$password', reset_token=NULL, token_expiry=NULL 
                  WHERE reset_token='$token'");

    $message = "<div class='alert alert-success'>Password reset successful!</div>";
}
?>

<!DOCTYPE html>
<html>
<head>
<title>Reset Password</title>
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
</head>

<body class="bg-light">

<div class="container mt-5">
  <div class="row justify-content-center">
    <div class="col-md-4 p-4 bg-white shadow rounded">

      <h4 class="text-center mb-3">Reset Password</h4>

      <?php echo $message; ?>

      <form method="POST">
        <input type="password" name="password" class="form-control mb-3" placeholder="New Password" required>
        <button class="btn btn-success w-100" name="reset">Reset Password</button>
      </form>

      <p class="text-center mt-3">
        <a href="login.html">Back to Login</a>
      </p>

    </div>
  </div>
</div>

</body>
</html>