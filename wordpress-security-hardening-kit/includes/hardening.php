<?php
define('DISALLOW_FILE_EDIT', true);
add_action('send_headers', function(){ header('X-Frame-Options: SAMEORIGIN'); });
