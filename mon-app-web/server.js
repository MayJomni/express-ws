const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware pour servir les fichiers statiques
app.use(express.static(path.join(__dirname, 'public')));

// Middleware personnalisé pour vérifier les heures ouvrables
app.use((req, res, next) => {
    const now = new Date();
    const day = now.getDay(); // 0 = dimanche, 1 = lundi, ..., 6 = samedi
    const hour = now.getHours();
    
    // Vérifier si c'est en heures ouvrables (lundi-vendredi, 9h-17h)
    const isWorkingHours = day >= 1 && day <= 5 && hour >= 9 && hour < 17;
    
    if (!isWorkingHours) {
        return res.sendFile(path.join(__dirname, 'views', 'closed.html'));
    }
    
    next();
});

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'home.html'));
});

app.get('/services', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'services.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});

// Démarrer le serveur
app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
    console.log('Application disponible du lundi au vendredi de 9h à 17h');
});