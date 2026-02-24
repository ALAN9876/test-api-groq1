// Gestion du formulaire de recherche
document.getElementById('searchForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const region = document.getElementById('region').value;
    const criteria = document.getElementById('criteria').value;
    const submitBtn = document.querySelector('.btn-search');
    const spinner = document.querySelector('.spinner');
    const resultsSection = document.getElementById('resultsSection');
    const errorSection = document.getElementById('errorSection');

    // Masquer les sections précédentes
    resultsSection.style.display = 'none';
    errorSection.style.display = 'none';

    // Afficher le spinner
    submitBtn.disabled = true;
    spinner.style.display = 'inline-block';

    try {
        const response = await fetch('/api/search-spots', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                region: region,
                criteria: criteria
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Erreur lors de la recherche');
        }

        // Afficher les résultats
        displayResults(data);

    } catch (error) {
        showError(error.message);
    } finally {
        // Masquer le spinner
        submitBtn.disabled = false;
        spinner.style.display = 'none';
    }
});

// Afficher les résultats
function displayResults(data) {
    const resultsDiv = document.getElementById('results');
    const resultsSection = document.getElementById('resultsSection');

    // Formater les résultats
    let html = `<h3>Resultats pour ${data.region}</h3>\n`;
    html += `<p><strong>Critères:</strong> ${data.criteria}</p>\n\n`;
    html += `<div class="spots-content">${escapeHtml(data.spots)}</div>`;

    resultsDiv.innerHTML = html;
    resultsSection.style.display = 'block';
    
    // Scroll vers les résultats
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Afficher une erreur
function showError(message) {
    const errorSection = document.getElementById('errorSection');
    const errorMessage = document.querySelector('.error-message');
    
    errorMessage.textContent = '❌ ' + message;
    errorSection.style.display = 'block';
    
    // Scroll vers l'erreur
    errorSection.scrollIntoView({ behavior: 'smooth' });
}

// Fermer l'erreur
function closeError() {
    document.getElementById('errorSection').style.display = 'none';
}

// Échapper les caractères HTML pour la sécurité
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}
