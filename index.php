<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>

    <link rel="preload" href="assets/images/icon_bucket.png" as="image" />
    <link rel="preload" href="assets/images/icon_bucket_red.png" as="image" />

    <!-- <script type="module" src="assets/script/game.js"></script>
    <link rel="stylesheet" href="assets/style.css?v=3"> -->
    <script src="<?php echo './assets/script/game.js?v=' . filemtime($_SERVER['DOCUMENT_ROOT'] . parse_url("http://localhost:5173/game/", PHP_URL_PATH) . './assets/script/game.js'); ?>" type="module"></script>
    <link rel="stylesheet" href="<?php echo './assets/style.css?v=' . filemtime($_SERVER['DOCUMENT_ROOT'] . parse_url("http://localhost:5173/game/", PHP_URL_PATH) . './assets/style.css'); ?>">
</head>
<body>
    <div id="game"></div>
</body>
</html>