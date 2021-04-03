# ClickMadoc

ClickMadoc permet de se connecter en une URL à Madoc (ou un autre service de l'université) sans avoir à se connecter manuellement.

Version Live : [cas.polytech.fun](https://cas.polytech.fun) (Aucun log sauvegardé)

## Installation

Pour mettre en place ClickMadoc, suivez les étapes suivantes

### Dépendances

Téléchargez les dépendances avec

    npm install

### Login / mdp

Créez un fichier _.env_ à la racine du projet et collez ceci :

    numetu=votre_numero_etudiant
    mdpetu=votre_mot_de_passe_etudiant

Vous remplacerez évidemment _votre_numero_etudiant_ par **votre** numéro étudiant et votre_mot_de_passe_etudiant par **votre** mot de passe étudiant.


## Lancement

Lancez le serveur avec :

    npm start

la console vous transmet votre URL perso qui vous permet d'accéder à Madoc

ex :

    Privates URLs : /5301f26c1b58f517e75e197d55ac7359b09764a7952d3486d17b9e0183c1248b/:url

## Utilisation

### Madoc

Vous pouvez vous connecter directement à Madoc avec votre URL privée.

ex :

    localhost:2727/5301f26c1b58f517e75e197d55ac7359b09764a7952d3486d17b9e0183c1248b

### Autre site

Vous pouvez utiliser des liens custom en rajoutant l'URL (encodé avec [ce site](https://www.urlencoder.org/) par exemple) dans la route.

ex (scolarité):
    
    localhost:2727/5301f26c1b58f517e75e197d55ac7359b09764a7952d3486d17b9e0183c1248b/https%3A%2F%2Fscolarite.polytech.univ-nantes.fr%2F

### Autre logins

Vous pouvez utiliser des logins définis dans l'URL (vous serez redirigé vers Madoc)

ex :
    
    localhost:2727/E176957U/MonMotDePasse

### Autre logins et autre site

Vous pouvez utiliser des logins définis dans l'URL et des liens custom en rajoutant l'url (encodé avec [ce site](https://www.urlencoder.org/) par exemple) dans la route.

ex :
    
    localhost:2727/E176957U/MonMotDePasse/https%3A%2F%2Fscolarite.polytech.univ-nantes.fr%2F

