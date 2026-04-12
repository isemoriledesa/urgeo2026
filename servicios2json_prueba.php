<?php
$srv="05";
set_time_limit(0);
$objCOM = new COM("libcom2.libcom2");
$cjson = $objCOM->serviciossisgad($srv);
unset($objCOM);
$chars_no_valid = array(chr(2),chr(26));
$cjson = str_replace($chars_no_valid, "", $cjson);
echo $cjson;

?>