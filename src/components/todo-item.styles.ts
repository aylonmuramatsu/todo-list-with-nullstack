const clsx = require("clsx");

// Estilos base
const base = {
  container:
    "bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 p-4 transition-all duration-300 group",
  title: "font-medium",
  button:
    "w-8 h-8 rounded-lg transition-all duration-300 flex items-center justify-center border",
  buttonsContainer: "flex gap-2 transition-opacity duration-300",
};

// Estados
const states = {
  checked: {
    container: "opacity-70",
    title: "text-gray-400 line-through",
    buttonsContainer: "opacity-100",
    checkButton:
      "bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400 hover:text-yellow-300 border-yellow-500/30",
  },
  unchecked: {
    container: "hover:bg-white/15",
    title: "text-white",
    buttonsContainer: "opacity-0 group-hover:opacity-100",
    checkButton:
      "bg-green-500/20 hover:bg-green-500/30 text-green-400 hover:text-green-300 border-green-500/30",
  },
  remove:
    "bg-red-500/20 hover:bg-red-500/30 text-red-400 hover:text-red-300 border-red-500/30",
};

// Função simples para criar estilos
export const createTodoItemStyles = (variant = "default") => {
  const getState = (isChecked) =>
    isChecked ? states.checked : states.unchecked;

  return {
    container: (isChecked) =>
      clsx(base.container, getState(isChecked).container),
    title: (isChecked) => clsx(base.title, getState(isChecked).title),
    buttonsContainer: (isChecked) =>
      clsx(base.buttonsContainer, getState(isChecked).buttonsContainer),
    checkButton: (isChecked) =>
      clsx(base.button, getState(isChecked).checkButton),
    removeButton: () => clsx(base.button, states.remove),
  };
};

// Estilo padrão
export const todoItemStyles = createTodoItemStyles();
