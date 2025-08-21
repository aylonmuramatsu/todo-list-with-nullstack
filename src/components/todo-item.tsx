import { todoItemStyles } from './todo-item.styles';

export const TodoItem = ({ item, context }) => {
  const isChecked = !!item.checked;

  const handleCheckClick = () => {
    context.checkTodo({ id: item.id });
  };

  const handleRemoveClick = () => {
    context.removeTodo({ id: item.id });
  };

  return (
    <div class={todoItemStyles.container(isChecked)}>
      <div class="flex items-center justify-between">
        <span class={todoItemStyles.title(isChecked)}>{item.title}</span>
        <div class={todoItemStyles.buttonsContainer(isChecked)}>
          <button
            class={todoItemStyles.checkButton(isChecked)}
            type="button"
            onclick={handleCheckClick}
            aria-label={
              isChecked ? 'Desmarcar como concluído' : 'Marcar como concluído'
            }
          >
            {isChecked ? '↺' : '✓'}
          </button>
          <button
            class={todoItemStyles.removeButton()}
            type="button"
            onclick={handleRemoveClick}
            aria-label="Remover"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
};
