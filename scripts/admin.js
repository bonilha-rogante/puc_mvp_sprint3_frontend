const API_URL = 'http://127.0.0.1:5001'
const CEP_SERVICE_URL = 'http://127.0.0.1:5002'

if(sessionStorage.getItem('isAdmin') !== 'true') {
    window.location.href = 'index.html'
}

let deleteUserId = null

const loadUsers = async () => {
    //adicionei o cache no-store para tentar forçar a atualizacao dos dados na lista de ediçao
    try {
        const response = await fetch(`${API_URL}/users`, {cache: 'no-store'})
        const data = await response.json()
        const tbody = document.getElementById('usersTableBody')
        tbody.innerHTML = ''

        if(!data.users || data.users.length === 0) { 
            tbody.innerHTML = '<tr>td colspan="6" style="text-align:center; padding:20px;">Nenhum Usuário</td></tr>'
            return
        }

        data.users.forEach(user => {
            const nomeCompleto = `${user.nome} ${user.sobrenome}`
            const tr = document.createElement('tr')
            tr.innerHTML = `
            <td>${user.id}</td>
            <td>${nomeCompleto}</td>
            <td>${user.email}</td>
            <td>${user.departamento}</td>
            <td>${user.city}</td>
            <td>${user.state}</td>
            <td>
                <button class="btn-edit" onclick='editUser(${JSON.stringify(user)})'>Editar</button>
                <button class="btn-danger" onclick="openDeleteModal(${user.id}, '${nomeCompleto}')">Excluir</button>
            </td>
            `

            tbody.appendChild(tr)
        })
    } catch (error) {
        console.error(error)
        alert('Erro ao carregar usuários')
    }
}

const editUser = (user) => {
    document.getElementById('formTitle').textContent = `Editar usuário #${user.id}`
    document.getElementById('userId').value = user.id
    document.getElementById('fName').value = user.nome
    document.getElementById('fLastname').value = user.sobrenome
    document.getElementById('fEmail').value = user.email
    document.getElementById('fCep').value = user.cep
    document.getElementById('fDepartment').value = user.departamento
    
    document.getElementById('fAddress').value = user.address || ''
    document.getElementById('fNeighborhood').value = user.neighborhood || ''
    document.getElementById('fCity').value = user.city || ''
    document.getElementById('fState').value = user.state || ''

}

const clearForm = () => {
    document.getElementById('formTitle').textContent = 'Editar usuário'
    document.getElementById('userId').value = ''
    document.getElementById('fName').value = ''
    document.getElementById('fLastname').value = ''
    document.getElementById('fEmail').value = ''
    document.getElementById('fCep').value = ''
    document.getElementById('fDepartment').value = ''
    document.getElementById('fAddress').value = ''
    document.getElementById('fNeighborhood').value = ''
    document.getElementById('fCity').value = ''
    document.getElementById('fState').value = ''
}

const buscarCepAdmin = async (cep) => {
    const cepLimpo = cep.replace(/\D/g, '')
    if (cepLimpo.length !== 8) return

    try { 
        const response = await fetch(`${CEP_SERVICE_URL}/cep/${cepLimpo}`)
        if (!response.ok) {
            document.getElementById('fAddress').value = ''
            document.getElementById('fNeighborhood').value = ''
            document.getElementById('fCity').value = ''
            document.getElementById('fState').value = ''
            return
        }

        const data = await response.json()
        document.getElementById('fAddress').value = data.address || ''
        document.getElementById('fNeighborhood').value = data.neighborhood || ''
        document.getElementById('fCity').value = data.city || ''
        document.getElementById('fState').value = data.state || ''
    } catch (error) {
        console.error('Erro ao buscar CEP:', error)
    }
}


const saveUser = async () => {
    const id = document.getElementById('userId').value
    const name = document.getElementById('fName').value
    const lastName = document.getElementById('fLastname').value
    const email = document.getElementById('fEmail').value
    const cep = document.getElementById('fCep').value
    const department = document.getElementById('fDepartment').value

    if (!id) {
        alert('Selecione um usuário na tabela para editar')
        return
    }


    // Update Parcial
    const formData = new FormData()
    if (name) formData.append('name', name)
    if (lastName) formData.append('last_name', lastName)
    if (email) formData.append('email', email)
    if (cep) formData.append('cep', cep)
    // if (neighborhood) formData.append('neighborhood', neighborhood)
    // if (cep) formData.append('cep', city)
    // if (cep) formData.append('cep', state)
    // if (cep) formData.append('cep', address)
    if (department) formData.append('department', department)

    try {
        const response = await fetch(`${API_URL}/user/${id}`, {
            method: 'PUT',
            body: formData
        })

        if(!response.ok) {
            const err = await response.json()
            throw new Error(err.message || 'Erro ao salvar')
        }

        alert('Usuário atualizaco com sucesso!')

        clearForm()

        await loadUsers()
    } catch(error) {
        console.error(error)
        alert(error.message || 'Erro ao salvar')
    }
}


// Modal
const openDeleteModal = (id, nome) => {
    deleteUserId = id
    document.getElementById('deleteMessage').innerHTML = `Tem certeza que deseja excluir <strong>${nome}</strong>?`
    document.getElementById('deleteModal').classList.remove('hidden')
}

const closeDeleteModal = () => {
    deleteUserId = null
    document.getElementById('deleteModal').classList.add('hidden')
}

const confirmDelete = async() =>{
    if(!deleteUserId) return

    try {
        const response = await fetch(`${API_URL}/user/${deleteUserId}`, {
            method: 'DELETE'
        })

        if(!response.ok) throw new Error('Erro ao excluir')

        closeDeleteModal()
        loadUsers()
    } catch(error) {
        console.error(error)
        alert('Erro ao excluir usuário')
    }
}

const adminLogout = () => {
    sessionStorage.removeItem('isAdmin')
    window.location.href = 'index.html'
}


// listeners

document.addEventListener('DOMContentLoaded', () => {
    const cepInput = document.getElementById('fCep')
    if (cepInput) {
        // dispara a busca quando sair do campo
        cepInput.addEventListener('blur', (e) => buscarCepAdmin(e.target.value))

        // MÁSCARA
        cepInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '')
            if (value.length > 5) {
                value = value.replace(/^(\d{5})(\d)/, '$1-$2')
            }
            e.target.value = value
        })
    }
})

loadUsers()