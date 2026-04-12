<?php
$srv=$_POST['srv'];
set_time_limit(0);
header('Content-Type: application/json; charset=UTF-8');
$objCOM = new COM("libcom2.libcom2");
$cjson = $objCOM->serviciossisgad($srv);
unset($objCOM);
$chars_no_valid = array(chr(2),chr(26));
$cjson = str_replace($chars_no_valid, "", $cjson);
echo $cjson;

?>