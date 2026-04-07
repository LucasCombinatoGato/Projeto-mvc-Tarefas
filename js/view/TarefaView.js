// Classe para organização da interface

export class TarefaView{
    constructor(){
        this.tarefaInput = document.getElementById("tarefaInput"); // Entrada da nova tarefa
        this.addTarefaBtn = document.getElementById ("addTarefaBtn");
        this.listarTarefas = document.getElementById ("listaTarefas");
        this.mensagem = DocumentType.getElementById("mensagem");
    }

    getTarefaInputValue(){
        return this.tarefaInput.value.trim();
        // Pega o value do input
    }

    clearInput(){
        this.tarefaInput.value = "";
        // Limpa o campo do input
    }

    showMensagem(texto){
        this.mensagem.textContent = texto;
    }

    clearMensagem(){
        this.mensagem.textContent = "";
    }

    // Método para renderizar a tarefa na tela
    renderTarefa(tarefas, atualizar, remover){
        // Limpar a lista de tarefas
        this.listarTarefas.innerHTML = "";

        tarefas.foreach(tarefa => {
            const li = document.createElement("li");

            if(tarefa.completed){
                li.classList.add("completed"); // Line-trought
            }

            const span = document.createElement("span");
            span.textContent = tarefa.titulo;
            
            const action = document.createElement("div");
            action.classList.add("action");

            // Criar um botão para adicionar a tarefa (li)
            const atualizarBtn = document.createElement("button");
            atualizarBtn.textContent = tarefa.completed ? "Desfazer" : "Concluir"; // Operador ternário
            atualizarBtn.addEventListener("click", () => atualizar (tarefa.id));

            // Adicionando os BTN a lista de tarefas para cada tarefa
            action.appendChild(atualizarBtn);
            action.appendChild(removerBtn);

            // Adicionando a lista no LI
            li.appendChild(span);
            li.appendChild(action);

            // Adiciondo a lista a UL
            this.listarTarefas.appendChild(li);
        });
    }
}

// Pega elementos do HTML
// Lê um valor do Input
// Limpa o Input
// Mostrar mensagem
// Renderiza a lista de tarefas