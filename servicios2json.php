<?php

header('Content-Type: application/json; charset=UTF-8');

$srv = $_POST['srv'] ?? '';

// detectar si estás en casa (localhost)
$isLocalhost =
    $_SERVER['SERVER_NAME'] === 'localhost' ||
    $_SERVER['SERVER_ADDR'] === '127.0.0.1';

// ==========================
// 🏠 CASA → LLAMA A PADOMI
// ==========================
if ($isLocalhost) {

    $url = "http://padomi.essalud.gob.pe/urgeo2026/servicios2json.php";

    $options = [
        "http" => [
            "method"  => "POST",
            "header"  => "Content-Type: application/x-www-form-urlencoded",
            "content" => http_build_query([
                "srv" => $srv
            ])
        ]
    ];

    echo file_get_contents($url, false, stream_context_create($options));
    exit;
}

// ==========================
// 🏢 OFICINA → COM+
// ==========================
$objCOM = new COM("libcom2.libcom2");
$json = $objCOM->serviciossisgad($srv);
unset($objCOM);

echo $json;

?>