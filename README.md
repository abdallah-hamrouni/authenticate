 Pourquoi l’application n’a-t-elle pas besoin de stocker directement les mots de passe ?

L’application ne stocke pas les mots de passe car cette responsabilité est déléguée à Firebase Authentication. Firebase gère de manière sécurisée le stockage, le chiffrement et la vérification des mots de passe. Cela évite à l’application de gérer des données sensibles et réduit les risques de sécurité.

 Partie 2 — Connexion
 L’utilisateur existe-t-il dans l’application ou chez le fournisseur ?

L’utilisateur existe chez le fournisseur, c’est-à-dire dans Firebase Authentication. L’application cliente ne fait qu’utiliser ce service pour authentifier les utilisateurs.

 Que contrôle encore l’application cliente ?

L’application cliente contrôle :

l’interface utilisateur (formulaires, boutons)
la validation des champs
l’affichage des messages (succès ou erreur)
la redirection après connexion
l’accès aux pages selon l’état connecté ou non


Partie 3 — Création de compte
En quoi la création de compte depuis l’application change-t-elle le rôle de l’application ?

L’application ne se contente plus de connecter un utilisateur existant. Elle devient aussi capable de demander au fournisseur (Firebase) de créer un nouveau compte. Elle joue donc un rôle actif dans la gestion des utilisateurs.

 Pourquoi faut-il valider les champs côté client même si Firebase vérifie déjà certaines contraintes ?

La validation côté client permet :

d’améliorer l’expérience utilisateur (réponse immédiate)
d’éviter des requêtes inutiles vers le serveur
de guider l’utilisateur avant l’envoi des données

 Partie 4 — Politique de mot de passe
 Une politique plus stricte améliore-t-elle toujours la sécurité réelle ?

Non, une politique trop stricte peut nuire à la sécurité. Les utilisateurs peuvent choisir des mots de passe prévisibles, les noter ou les réutiliser ailleurs, ce qui augmente les risques.

 Quel est le risque d’un mot de passe “conforme” mais réutilisé ailleurs ?

Si le mot de passe est compromis sur un autre service, un attaquant peut l’utiliser pour accéder au compte. Même s’il respecte les règles de sécurité, sa réutilisation le rend vulnérable.

Partie 5 — Réinitialisation du mot de passe


La réinitialisation de mot de passe est gérée par Firebase via l’envoi d’un email sécurisé. L’application ne manipule jamais directement les mots de passe, ce qui renforce la sécurité.

 Partie 6 — Fournisseurs fédérés
 Quelle différence entre un compte local Firebase email/mot de passe et une authentification fédérée ?

Un compte local (email/mot de passe) est géré directement par Firebase avec des identifiants créés par l’utilisateur.
Une authentification fédérée (Google) utilise un fournisseur externe. L’utilisateur se connecte via son compte Google sans créer de nouveau mot de passe.

 L’application connaît-elle le mot de passe Google de l’utilisateur ?

Non, l’application ne connaît jamais le mot de passe Google. L’authentification est entièrement gérée par Google, qui fournit uniquement une preuve d’identité (token) à Firebase.



###  1. Dans l’application Firebase actuelle, quelles fonctionnalités dépendent d’un “compte local géré par le fournisseur” ?

Les fonctionnalités dépendantes d’un compte local sont :

- la création de compte (inscription)
- la connexion avec email/mot de passe
- la gestion des mots de passe (changement, oubli)
- la réinitialisation par email
- le stockage des identifiants utilisateur

Ces éléments sont entièrement gérés par Firebase Authentication.

---

###  2. Si on remplace Firebase par Pro Santé Connect, quels écrans deviennent inadaptés ou doivent être repensés ?

Les écrans suivants deviennent inutiles ou doivent être modifiés :

- formulaire de connexion (email/mot de passe)
- formulaire d’inscription
- page “mot de passe oublié”

 Avec ProSantéConnect, l’utilisateur est redirigé vers une plateforme externe pour s’authentifier.



###  3. Qu’est-ce que l’application devrait faire à la place d’un formulaire de connexion local ?

Au lieu d’un formulaire, l’application doit :

- proposer un bouton “Se connecter avec ProSantéConnect”
- rediriger l’utilisateur vers le fournisseur d’identité (PSC)
- récupérer un code d’autorisation après authentification
- échanger ce code contre un token sécurisé




###  4. Quelles nouvelles informations techniques faudrait-il configurer côté application ?

Il faut configurer :

- un Client ID
- un Client Secret
- une URL de redirection (redirect URI)
- les endpoints du fournisseur :
  - authorization endpoint
  - token endpoint

Ces informations sont fournies après l’enregistrement de l’application auprès de PSC.


###  5. Qu’est-ce qui change dans la responsabilité de l’application ?

Avec Firebase :
- l’application interagit directement avec un SDK
- certaines validations sont locales

Avec ProSantéConnect :
- l’application délègue totalement l’authentification
- elle ne gère plus les comptes ni les mots de passe
- elle doit gérer les tokens et les sessions




###  6. Que peut-on conserver malgré tout de l’application Firebase actuelle ?

On peut conserver :

- l’interface utilisateur (pages, design)
- la gestion des sessions (utilisateur connecté)
- la protection des routes (accès sécurisé)
- la logique métier de l’application

 Seule la partie authentification change.

---

###  7. Pourquoi le passage à PSC est-il plus lourd qu’un simple changement de SDK ?

Le passage à PSC est plus complexe car :

- il nécessite la mise en place du protocole OIDC (OAuth 2.0)
- il implique une redirection externe
- il demande une configuration technique (client ID, secret, endpoints)
- il nécessite une gestion des tokens (JWT)
- il impose des contraintes de sécurité (TLS, conformité santé)

