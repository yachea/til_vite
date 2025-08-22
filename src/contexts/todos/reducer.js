import { ACTIONS } from "./constants";

export function reducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD:
      // state에 initialState가 들어있다. action 에 도대체 뭐가 들어있길래 이 단어를 쓰는가...
      return { todos: [action.payload, ...state.todos] };
    case ACTIONS.EDIT:
      console.log(action);
      return {
        todos: state.todos.map(item =>
          item.id === action.payload.id
            ? { ...item, title: action.payload.title }
            : item,
        ),
      };
    case ACTIONS.DELETE:
      return {
        todos: state.todos.filter(item => item.id !== action.payload.id),
      };
    case ACTIONS.TOGGLE:
      return {
        todos: state.todos.map(item =>
          item.id === action.payload.id
            ? { ...item, completed: !item.completed }
            : item,
        ),
      };

    default:
      return state;
  }
}
