# Fiche source

Version : 0.1.0

## Présentation

Extension carte pour revue de presse, compatible Chrome et Firefox (Manifest V3).
Elle affiche le titre et le domaine (nom d'hôte uniquement) de l'onglet HTTP ou HTTPS actif.
Le texte est sélectionnable et copiable manuellement.

## Confidentialité et sécurité

La seule permission demandée est `activeTab`. Elle permet de consulter temporairement le titre et l'adresse de l'onglet actif après une action de l'utilisateur sur l'extension, sans accès permanent à tous les sites.
Aucune collecte, sauvegarde, transmission, surveillance de navigation, modification des pages ou requête réseau n'est effectuée par l'extension.
Aucune bibliothèque tierce. Affichage en texte brut avec `textContent`, jamais avec `innerHTML`.

## Fichiers

- manifest.json : configuration.
- popup.html : interface.
- popup.js : récupération et affichage.
- README.md : documentation.

## Téléchargement

1. Ouvrir https://github.com/seayousooon/fiche-source (connexion au compte autorisé nécessaire, dépôt privé).
2. Cliquer sur Code, puis Download ZIP.
3. Enregistrer et décompresser le ZIP (Extraire tout sous Windows).
4. Repérer le dossier contenant directement manifest.json.

## Chrome

1. Ouvrir chrome://extensions dans la barre d'adresse.
2. Activer le Mode développeur.
3. Cliquer sur Charger l'extension non empaquetée.
4. Sélectionner le dossier décompressé contenant manifest.json.
5. Ouvrir une page HTTP ou HTTPS puis cliquer sur Fiche source dans le menu Extensions. Épingler l'icône si souhaité.

### Retrait

Ouvrir chrome://extensions, repérer Fiche source, cliquer sur Supprimer et confirmer.

## Firefox

1. Ouvrir about:debugging dans la barre d'adresse.
2. Cliquer sur Ce Firefox.
3. Cliquer sur Charger un module complémentaire temporaire.
4. Sélectionner manifest.json dans le dossier décompressé.
5. Ouvrir une page HTTP ou HTTPS puis cliquer sur Fiche source dans le menu des extensions.

Attention : cette installation est temporaire ; elle disparaît au redémarrage de Firefox. Il faut alors charger de nouveau le module.

### Retrait

Ouvrir about:debugging, cliquer sur Ce Firefox puis sur Supprimer à côté de Fiche source.

## Quatre essais de validation

Effectuer les essais dans les deux navigateurs.

1. Page normale : ouvrir https://example.com. Attendu : titre Example Domain, domaine example.com.
2. Adresse avec paramètres et fragment : ouvrir https://example.com/?test=123#exemple. Attendu : domaine example.com, sans protocole, port, chemin, paramètres ni fragment.
3. Titre vide ou absent : utiliser une page HTTP ou HTTPS dont le titre transmis par le navigateur est vide ou absent. Attendu : Titre indisponible et domaine correct. Certains navigateurs substituent un titre par défaut ; dans ce cas, un essai simulé est nécessaire pour tester cette branche.
4. Page interne : ouvrir chrome://settings (Chrome) ou about:preferences (Firefox). Si la fenêtre de l'extension peut s'ouvrir, attendre Titre indisponible, Domaine indisponible et une invitation à ouvrir une page HTTP ou HTTPS. Si le navigateur interdit l'ouverture, respecter cette protection.

## Mise à jour

Télécharger le nouveau ZIP, le décompresser, remplacer les fichiers locaux, recharger l'extension dans Chrome ou Firefox et refaire les essais.

## Documentation officielle

- GitHub : https://docs.github.com/en/repositories/working-with-files/using-files/downloading-source-code-archives
- Chrome : https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world
- Firefox : https://extensionworkshop.com/documentation/develop/temporary-installation-in-firefox/
- activeTab : https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/activeTab_permission
