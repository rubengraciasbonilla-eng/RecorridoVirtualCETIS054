<?php
$host = 'localhost';
$user = 'root';
$pass = ''; // tu contraseña de MySQL
$dbname = 'escuela';

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    die("Conexión fallida: " . $conn->connect_error);
}
?>
