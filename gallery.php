<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: strict-origin-when-cross-origin');
header('Cache-Control: public, max-age=300, stale-while-revalidate=60');

$folder = filter_input(INPUT_GET, 'folder', FILTER_UNSAFE_RAW);

if (!is_string($folder) || !preg_match('/\\Aenje-[0-9]{4}-[0-9]{2}\\z/', $folder)) {
    http_response_code(400);
    echo json_encode(
        ['images' => [], 'error' => 'Identificador de edição inválido.'],
        JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE
    );
    exit;
}

$archiveDirectory = __DIR__ . DIRECTORY_SEPARATOR . 'images' . DIRECTORY_SEPARATOR . 'arquivo-enje';
$requestedDirectory = $archiveDirectory . DIRECTORY_SEPARATOR . $folder;
$realArchiveDirectory = realpath($archiveDirectory);
$realRequestedDirectory = realpath($requestedDirectory);

if (
    $realArchiveDirectory === false ||
    $realRequestedDirectory === false ||
    !is_dir($realRequestedDirectory) ||
    dirname($realRequestedDirectory) !== $realArchiveDirectory
) {
    echo json_encode(['images' => []], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

$allowedExtensions = ['jpg', 'jpeg', 'png', 'webp', 'gif'];
$images = [];

foreach (scandir($realRequestedDirectory) ?: [] as $fileName) {
    if ($fileName === '.' || $fileName === '..') {
        continue;
    }

    $filePath = $realRequestedDirectory . DIRECTORY_SEPARATOR . $fileName;
    $extension = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));

    if (
        is_file($filePath) &&
        !is_link($filePath) &&
        in_array($extension, $allowedExtensions, true)
    ) {
        $images[] = 'images/arquivo-enje/' .
            rawurlencode($folder) . '/' .
            rawurlencode($fileName);
    }
}

sort($images, SORT_NATURAL | SORT_FLAG_CASE);

echo json_encode(
    ['images' => $images],
    JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE
);
