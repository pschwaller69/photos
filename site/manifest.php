<?php
// Manifeste de l'application installable (PWA). Public : le navigateur le lit sans cookie.
define('PHOTOS_NO_SESSION', true);
require __DIR__ . '/lib.php';

$name = site_title();
$short = mb_strlen($name) > 12 ? mb_substr($name, 0, 12) : $name;
$icons = [
    ['src' => 'assets/icons/icon-192.png', 'sizes' => '192x192', 'type' => 'image/png', 'purpose' => 'any'],
    ['src' => 'assets/icons/icon-512.png', 'sizes' => '512x512', 'type' => 'image/png', 'purpose' => 'any'],
    ['src' => 'assets/icons/maskable-512.png', 'sizes' => '512x512', 'type' => 'image/png', 'purpose' => 'maskable'],
];
header('Content-Type: application/manifest+json; charset=utf-8');
header('Cache-Control: public, max-age=86400');
echo json_encode([
    'id' => './',
    'name' => $name,
    'short_name' => $short,
    'description' => 'Rechercher et publier mes photos',
    'lang' => 'fr',
    'start_url' => 'index.php',
    'scope' => './',
    'display' => 'standalone',
    'background_color' => '#111214',
    'theme_color' => '#111214',
    'icons' => $icons,
    'shortcuts' => [
        ['name' => 'Rechercher', 'url' => 'index.php', 'icons' => [$icons[0]]],
        ['name' => 'Publier', 'url' => 'publier.php', 'icons' => [$icons[0]]],
    ],
], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
