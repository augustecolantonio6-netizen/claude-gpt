# Claude GPT

Chat personnel en français, avec une interface claire et quelques accents terracotta, des modes **Chat** et **Work**, et un sélecteur de modèles dans la zone de saisie.

## Déployer sur Vercel

1. Importe **augustecolantonio6-netizen/claude-gpt** depuis [Vercel](https://vercel.com/new).
2. Garde la branche **main**, la racine du dépôt et le préréglage **Other**. La configuration du dépôt sert **public** sans étape de build.
3. Clique sur **Deploy**. Aucune variable d’environnement n’est nécessaire.
4. Sur ton site, ouvre **Paramètres**, sélectionne le fournisseur puis colle ta clé et clique sur **Enregistrer**. Tu peux utiliser [Claude Console](https://platform.claude.com/settings/keys) ou [Google AI Studio](https://aistudio.google.com/apikey).

## Choisir un modèle

Claude Sonnet 5.5 est sélectionné au départ. Le menu propose aussi Claude Haiku 5.5, Opus 5.5 et Fable 5.2 avec une clé Anthropic. Avec une clé Google, il propose Gemini 3.8 Flash, 3.7 Flash, 3.5 Flash Lite, 3.1 Pro Preview et 3.1 Flash Lite. La disponibilité dépend de l’accès accordé à ta clé.

Le chat conserve le contexte quand tu changes de modèle. Il transmet les échanges et pièces jointes au fournisseur que tu sélectionnes. Si le fournisseur refuse un modèle, choisis-en un autre et clique sur **Réessayer**.

## Historique et pièces jointes

Le navigateur garde l’historique sur ton appareil. **Ctrl + K** ou **⌘ K** permet de le rechercher. La clé reste dans la session de l’onglet par défaut. La case de mémorisation la conserve sur cet appareil.

Le bouton **+** accepte les images PNG, JPEG ou WebP, les PDF et les fichiers texte ou Markdown. Un fichier peut peser jusqu’à 2 Mio. La taille totale d’un envoi est limitée à 4 Mo après encodage.

## Développement

Le projet fonctionne avec Node.js 22 ou plus récent et sans dépendances. Lance **npm run dev**, puis ouvre [localhost:3000](http://localhost:3000). **npm test** vérifie le relais et le streaming avec des réponses simulées.
