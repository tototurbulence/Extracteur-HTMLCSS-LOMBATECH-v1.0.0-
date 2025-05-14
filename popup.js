
// Fonction pour extraire le HTML et le CSS de la page active
// et les afficher dans la popup
//charger le dom
document.addEventListener("DOMContentLoaded", () => {

document.getElementById("extractButton").addEventListener("click", async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    chrome.scripting.executeScript({
        target: { tabId: tab.id },
        function: extractHTMLCSS
    });
    });


// Fonction pour envoyer le HTML et le CSS au script de fond
    chrome.runtime.onMessage.addListener((message) => {
    if (message.type === "htmlcss") {
        document.getElementById("htmlCode").value = message.html;
        document.getElementById("cssCode").value = message.css;
    }
    });

    // Fonction pour copier le HTML dans le presse-papiers
    document.getElementById("copyAll").addEventListener("click", () => {
    const text = `<!-- HTML -->\n${document.getElementById("htmlCode").value}\n\n/* CSS */\n${document.getElementById("cssCode").value}`;
    navigator.clipboard.writeText(text);
    });

  // Fonction pour extraire le HTML et le CSS de la page active
    function extractHTMLCSS() {
    const html = document.documentElement.outerHTML;
    let css = "";

    // Récupérer le CSS de la page
    for (let sheet of document.styleSheets) {
        try {
        for (let rule of sheet.cssRules) {
            css += rule.cssText + "\n";
        }
        } catch (e) {
        css += `/* Impossible d'accéder aux styles de ${sheet.href} */\n`; 
    }
    }


    // Envoyer le HTML et le CSS au script de fond
    chrome.runtime.sendMessage({ type: "htmlcss", html, css });
    }

    // Fonction pour le bouton copier Tout dans le presse-papiers 

    document.getElementById("copyAll").addEventListener("click", () => {
    const text = `<!-- HTML -->\n${document.getElementById("htmlCode").value}\n\n/* CSS */\n${document.getElementById("cssCode").value}`;
    navigator.clipboard.writeText(text);
    });

});