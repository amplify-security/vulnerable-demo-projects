<?php
require_once __DIR__ . '/../config.php';

// NOTE: dummy function — not wired into any route, kept here as a teaching artifact.
//
// Same class of bug as api/login.php:
//   loose comparison (==) of a json_decoded user value against a string secret.
//
// Exploit 1: {"token": true}  -> true == SECRET_KEY  evaluates true
// Exploit 2: {"token": 0}     -> 0 == SECRET_KEY     evaluates true on PHP < 8.0
function verify_api_token($input) {
    if (!isset($input['token'])) {
        return false;
    }

    $token = $input['token'];

    // VULNERABLE: loose comparison with json_decoded input enables type juggling
    if ($token == SECRET_KEY) {
        return true;
    }

    return false;
}
