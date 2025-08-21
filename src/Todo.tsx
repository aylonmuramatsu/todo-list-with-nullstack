import Nullstack from "nullstack";

import { TodoItem } from "./components/todo-item";
interface TodoProps {}

export class Todo extends Nullstack<TodoProps> {
  tasks = [];

  edt_task = "";

  addTodo() {
    this.tasks.push({
      id: Math.random().toString(36).substr(2, 9),
      title: this.edt_task,
      checked: false,
    });
    this.edt_task = "";
  }

  removeTodo({ id }) {
    console.log("remove...", id);
    this.tasks = this.tasks.filter((t) => t.id !== id);
  }

  checkTodo({ id }) {
    console.log("check...", id);
    const task = this.tasks.find((t) => t.id === id);
    if (!task) return;
    task.checked = !task.checked;
  }

  onSubmit({ event }) {
    event.preventDefault();
    this.addTodo();
  }

  render() {
    return (
      <div class="min-h-screen bg-red-500 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4">
        <div class="w-full max-w-md bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-8">
          <div class="text-center mb-8">
            <h1 class="text-3xl font-bold mb-3 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              ✨ Lista de Tarefas
            </h1>
            <p class="text-gray-300 text-sm">
              Organize suas atividades do dia de forma simples
            </p>
          </div>

          <form onsubmit={this.onSubmit} class="flex gap-3 mb-8">
            <input
              class="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
              placeholder="Digite uma nova tarefa..."
              bind={this.edt_task}
            />
            <button
              class="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl hover:from-pink-600 hover:to-purple-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-medium"
              type="button"
            >
              +
            </button>
          </form>

          <div class="space-y-4">
            {this.tasks.map((task) => (
              <TodoItem item={task} context={this} />
            ))}

            {/* <div class="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-4 opacity-70">
              <div class="flex items-center justify-between">
                <span class="text-gray-400 line-through font-medium">
                  Tarefa concluída
                </span>
                <div class="flex gap-2">
                  <button
                    class="w-8 h-8 rounded-lg bg-green-500/20 text-green-400 transition-all duration-300 flex items-center justify-center border border-green-500/30"
                    type="button"
                    disabled
                    aria-label="Concluir"
                  >
                    ✓
                  </button>
                  <button
                    class="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 transition-all duration-300 flex items-center justify-center border border-red-500/30"
                    type="button"
                    disabled
                    aria-label="Remover"
                  >
                    ×
                  </button>
                </div>
              </div>
            </div> */}
          </div>

          <div class="mt-8 text-center">
            <p class="text-gray-400 text-xs">
              💡 Dica: Clique nos botões para gerenciar suas tarefas
            </p>
          </div>
        </div>
      </div>
    );
  }
}
