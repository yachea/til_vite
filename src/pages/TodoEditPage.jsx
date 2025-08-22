import { useParams } from "react-router-dom";
import TodoEdit from "../components/todos/TodoEdit";
import { useTodos } from "../contexts/todos/useTodos";
import { useEffect, useState } from "react";

function TodoEditPage() {
  // js자리
  const { id } = useParams();
  const [todo, setTodo] = useState(null);
  const { todos, findTodo } = useTodos();

  // 1. 전체 목록 가져와서 찾아내기
  // 아래 방식은 권장 하지 앟는다. 차라리 액션 하나 만드는걸 권장
  // useEffect(() => {
  //   if (todos.length > 0) {
  //     const result = todos.find(item => item.id === id);
  //     console.log("찾았다 :", result);
  //   }
  // }, [todos]);

  // 2. 아이디를 전달해서 해당하는 요소만 찾기
  // - action 을 하나 더 만들기
  useEffect(() => {
    if (id) {
      const result = findTodo(id);
      setTodo(result);
    }
  }, [id]);
  console.log(id);

  if (!todo) {
    return <div>잘못된 아이디 입니다.</div>;
  }

  // jsx 자리
  return (
    <div>
      <h2>편집창</h2>
      {todo ? <TodoEdit todo={todo} /> : <div>자료가 없습니다.</div>}
    </div>
  );
}

export default TodoEditPage;
