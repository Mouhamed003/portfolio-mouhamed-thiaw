
// Message dans la console
console.log("Bienvenue sur le portfolio de Mouhamed Thiaw !");

// Navigation fluide
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        console.log("Navigation vers :", link.textContent);
    });
});
