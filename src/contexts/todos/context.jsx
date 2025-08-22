import { createContext, useReducer } from "react";
import { reducer } from "./reducer";
import { initialState } from "./initialState";
import { addTodo, deleteTodo, editTodo, toggleTodo } from "./actions";

export const TodoContext = createContext();

export function TodoProvider({ children }) {
  // const [state, dispatch] = useReducer(2리듀서함수 , 1초기값)
  const [state, dispatch] = useReducer(reducer, initialState);

  // 추가된 부분
  const actions = {
    add: todo => dispatch(addTodo(todo)),
    edit: (id, title) => dispatch(editTodo(id, title)),
    toggle: id => dispatch(toggleTodo(id)),
    remove: id => dispatch(deleteTodo(id)),
    find: id => state.todos.find(item => item.id === id),
  };

  // 외부로 노출할 내용 객체
  const value = {
    todos: state.todos,
    addTodo: actions.add,
    deleteTodo: actions.remove,
    toggleTodo: actions.toggle,
    editTodo: actions.edit,
    findTodo: actions.find,
  };

  // value 안에는 글로벌한 state를 넣어야한다는데 글로벌이 뭐지...
  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}
