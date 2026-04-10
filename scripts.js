const cepInput = document.querySelector('#cep');
const form = document.querySelector('#address-form');

// 1. Função para buscar o CEP
async function buscarCEP(cep) {
    if (cep.length !== 8) return;

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();

        if (data.erro) {
            alert("CEP não encontrado!");
            return;
        }

        document.querySelector('#logradouro').value = data.logradouro;
        document.querySelector('#bairro').value = data.bairro;
        document.querySelector('#cidade').value = data.localidade;

        salvarDados(); // Salva após o preenchimento automático
    } catch (error) {
        console.error("Erro na busca:", error);
    }
}

// 2. Salvar na Web Storage (Local Storage)
function salvarDados() {
    const dados = {
        cep: document.querySelector('#cep').value,
        logradouro: document.querySelector('#logradouro').value,
        bairro: document.querySelector('#bairro').value,
        cidade: document.querySelector('#cidade').value,
        numero: document.querySelector('#numero').value
    };
    localStorage.setItem('formData', JSON.stringify(dados));
}

// 3. Restaurar dados ao carregar
function carregarDados() {
    const salvo = localStorage.getItem('formData');
    if (salvo) {
        const dados = JSON.parse(salvo);
        Object.keys(dados).forEach(key => {
            if(document.querySelector(`#${key}`)) {
                document.querySelector(`#${key}`).value = dados[key];
            }
        });
    }
}

// Event Listeners
cepInput.addEventListener('blur', () => buscarCEP(cepInput.value));
form.addEventListener('input', salvarDados); // Salva sempre que algo for digitado
window.addEventListener('load', carregarDados);


