import { createContext, useContext, useReducer } from "react";

// 2. 리듀서 함수 생성
// action : {type: 문자열, payload: 값}
// action.type
// action.payload
function todosReducer(state, action) {
  switch (action.type) {
    case "ADD":
      // state에 initialState가 들어있다. action 에 도대체 뭐가 들어있길래 이 단어를 쓰는가...
      return { todos: [action.payload, ...state.todos] };
    case "EDIT":
      return {
        todos: state.todos.map(item =>
          item.id === action.payload.id
            ? { ...item, title: action.payload.title }
            : item,
        ),
      };
    case "DELETE":
      return {
        todos: state.todos.filter(item => item.id !== action.payload.id),
      };
    case "TOGGLE":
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

// 3. 컨텍스트 생성
const TodoContext = createContext();

// 4. 프로바이더 생성
export function TodoProvider({ children }) {
  // const [state, dispatch] = useReducer(2리듀서함수 , 1초기값)
  const [state, dispatch] = useReducer(todosReducer, initialState);

  // action 실행을 해주는 즉, dispatch 해주는 함수를 미리 만들자.
  // action 전용 함수 action : {type: 문자열, payload: 값}
  const addTodo = todo => dispatch({ type: "ADD", payload: todo });
  const editTodo = (id, title) =>
    dispatch({ type: "EDIT", payload: { id, title } });
  const toggleTodo = id => dispatch({ type: "TOGGLE", payload: { id } });
  const deleteTodo = id => dispatch({ type: "DELETE", payload: { id } });

  // 외부로 노출할 내용 객체
  const value = {
    todos: state.todos,
    addTodo,
    deleteTodo,
    toggleTodo,
    editTodo,
  };

  // value 안에는 글로벌한 state를 넣어야한다는데 글로벌이 뭐지...
  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}

// 5. 커스텀 훅 생성 일일이 파일마다 context를 불러오는걸 막아줌.
export function useTodos() {
  return useContext(TodoContext);
}
