import { useTodos } from "../../contexts/todos/useTodos";
import TodoItem from "./TodoItem";

const TodoList = ({ editId, onEndEdit, onStartEdit }) => {
  // js자리

  // TodoContext 에 있는 valude 에 있는 것을 가져옴.
  const { todos } = useTodos();

  // 오로지 하나만 편집이 가능하도록 ID를 저장해줌.

  // jsx 자리
  return (
    <div>
      <h2>할일 목록</h2>
      <div>
        <ul>
          {/* value에있는 todos를 가져와서 정상작동함. */}
          {todos.map(item => (
            <TodoItem
              key={item.id}
              todo={item}
              //  하나만 편집이 가능하도록 구성
              editId={editId}
              onStartEdit={onStartEdit}
              onEndEdit={onEndEdit}
            />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TodoList;
