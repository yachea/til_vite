import { useState } from "react";
import TodoList from "./components/todos/TodoList";
import TodoWrite from "./components/todos/TodoWrite";
import { TodoProvider } from "./contexts/todos/context";

function App() {
  // js 자리
  //  ---페이지를 분리시켰으면 이부분은 그냥 List에서 작업하면 된다.
  const [editId, setEditId] = useState(null);
  // 편집을 시작했다.
  const onStartEdit = id => {
    setEditId(id);
  };
  // 편집을 종료했다.
  const onEndEdit = () => {
    setEditId(null);
  };
  // ---여기까지

  // jsx 자리
  return (
    <div>
      <h1>할일 앱 서비스</h1>
      <TodoProvider>
        <div>
          <TodoWrite onEndEdit={onEndEdit} />
          <TodoList
            onEndEdit={onEndEdit}
            onStartEdit={onStartEdit}
            editId={editId}
          />
        </div>
      </TodoProvider>
    </div>
  );
}

export default App;
