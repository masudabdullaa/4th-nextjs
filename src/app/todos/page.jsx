import { FaCheck, FaRegWindowClose } from "react-icons/fa";

const TodosPage = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos");
    const todos = await res.json();

    return (
        <div>
            <h2 className='text-2xl font-bold'>Todo </h2>
            <ul>
                {
                    todos.map(todo=> <div className="flex items-center justify-between" key={todo.id}>
                        <li>{todo.title}</li>
                        <li>{todo.completed === true ? <FaCheck/> : <FaRegWindowClose/>}</li>
                    </div>
                    )
                }
            </ul>
        </div>
    );
};

export default TodosPage;