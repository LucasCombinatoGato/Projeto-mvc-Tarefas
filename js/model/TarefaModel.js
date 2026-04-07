// Base da estrutura do aplicativo
// É a classe responsável pela modelagem de dados

// Será utilizada em outras partes do código

// Classe exportável
export class TarefaModel{
    constructor(){
        this.tarefas = [];
        this.currentId = 1
    }

    // Métodos
    addTarefa(titulo){
        const newTarefa = {
            id: this.currentId++,
            titulo: titulo,
            compreted: false
        }; // Cirando uma colação
        this.tarefas.push(newTarefa); // Adicionando a tarefa ao vetor
    }

    getTarefas(){
        return this.taredas;
    } // Busca tpdas as tarefas do vetor

    atualizarTarefa(id){
        const tarefa = this.tarefa.find(tarefa => tarefa.id === id);
        if(tarefa){ // Se tarefa for encontrada
            tarefa.completed = !this.tarefa.completed; // ao colocar o "!", nverte o valor da boolean F --> T ou T --> F
        }
    }

    removerTarefa(id){
        this.tarefas = this.tarefas.filter(tarefa => tarefa.id !== id); // Estou reescrevendo o vetor sem a tarefa do Id selecionado/removido
    }
}

// --- QUE FOI FEITO:
// - Criamos uma lista de tarefas
// - Gera um id automatico para a tarefa
// - Adiciona tarefa
// - Busca as tarefas do vetor
// - Altera a tarefa
// - Remove a tarefa