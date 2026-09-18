<?php

declare(strict_types=1);

require_once __DIR__ . '/../../app/helpers/api_helper.php';
require_once __DIR__ . '/../../app/models/Category.php';

api_require_method('GET');
$auth = api_require_auth(['admin', 'bos', 'karyawan']);
$pdo = db();

$categories = Category::all($pdo);
$data = [];
foreach ($categories as $cat) {
    $data[] = [
        'id' => (int) $cat['id'],
        'name' => (string) $cat['name'],
    ];
}

api_ok([
    'categories' => $data,
]);
