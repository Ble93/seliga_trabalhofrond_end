// script.js
// Função para validar e adicionar aluno
document.getElementById('formularioAluno').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o envio padrão do formulário
    
    // Limpar mensagens de erro
    document.querySelectorAll('.error').forEach(el => el.textContent = '');
    
    // Obter valores
    const nome = document.getElementById('nome').value.trim();
    const nota1 = parseFloat(document.getElementById('nota1').value);
    const nota2 = parseFloat(document.getElementById('nota2').value);
    const nota3 = parseFloat(document.getElementById('nota3').value);
    const frequencia = parseFloat(document.getElementById('frequencia').value);
    
    let valido = true;
    
    // Validações
    if (!nome) {
        document.getElementById('erroNome').textContent = 'Nome é obrigatório.';
        valido = false;
    }
    
    if (isNaN(nota1) || nota1 < 0 || nota1 > 10) {
        document.getElementById('erroNota1').textContent = 'Nota deve ser entre 0 e 10.';
        valido = false;
    }
    
    if (isNaN(nota2) || nota2 < 0 || nota2 > 10) {
        document.getElementById('erroNota2').textContent = 'Nota deve ser entre 0 e 10.';
        valido = false;
    }
    
    if (isNaN(nota3) || nota3 < 0 || nota3 > 10) {
        document.getElementById('erroNota3').textContent = 'Nota deve ser entre 0 e 10.';
        valido = false;
    }
    
    if (isNaN(frequencia) || frequencia < 0 || frequencia > 100) {
        document.getElementById('erroFrequencia').textContent = 'Frequência deve ser entre 0 e 100.';
        valido = false;
    }
    
    if (!valido) return;
    
    // Calcular média
    const media = ((nota1 + nota2 + nota3) / 3).toFixed(2);
    
    // Determinar situação (exemplo: aprovado se média >= 6 e frequência >= 75)
    const situacao = (media >= 6 && frequencia >= 75) ? 'Aprovado' : 'Reprovado';
    
    // Inserir na tabela
    const tabela = document.getElementById('tabelaAlunos').querySelector('tbody');
    const novaLinha = tabela.insertRow();
    
    novaLinha.insertCell(0).textContent = nome;
    novaLinha.insertCell(1).textContent = nota1;
    novaLinha.insertCell(2).textContent = nota2;
    novaLinha.insertCell(3).textContent = nota3;
    novaLinha.insertCell(4).textContent = media;
    novaLinha.insertCell(5).textContent = frequencia;
    novaLinha.insertCell(6).textContent = situacao;
    
    // Limpar formulário
    document.getElementById('formularioAluno').reset();
});