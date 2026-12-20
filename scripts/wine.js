const API_URL = 'http://127.0.0.1:5001'

const form = document.getElementById('wineForm')

const result = document.getElementById('wineResult')

form.addEventListener('submit', async(event) => {
    event.preventDefault()

    const formData = new FormData(form)

    result.textContent = 'Classificando...'

    try {
        const response = await fetch(`${API_URL}/wine/predict`, {
            method: 'POST',
            body: formData
        })

        if (!response.ok) {
            throw new Error('Erro na classificação')
        }

        const data = await response.json()

        result.textContent =`Variedade sugerida: ${data.variety}`
    
    } catch (error) {
        result.textContent = 'Não foi possível classificar o vinho.'
    } 
})