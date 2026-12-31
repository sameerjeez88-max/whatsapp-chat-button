<?php
add_filter('woocommerce_checkout_fields', function($f){ unset($f['billing']['billing_company']); return $f; });
