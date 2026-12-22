# Atlas de Grand Line

Encyclopédie de fans non officielle consacrée à One Piece. Illustrations © Eiichiro Oda, Shueisha et Toei Animation.

## Cloudflare Pages

Choisir la branche main, conserver le dossier racine par défaut, lancer `node build.mjs` et publier le répertoire `dist`.

## Développement

Les sources HTML, JavaScript et CSS sont à la racine. Les fichiers assets-*.tar.gz regroupent les images et les polices par collection. Node.js et tar suffisent à reconstruire le site. Lancez `node build.mjs` puis ouvrez `dist/index.html`. Pour servir le site localement avec Python, utilisez `python -m http.server 8000 --directory dist`.
