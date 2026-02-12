import TaskList from "../components/TaskList"
import TaskItem from "../components/TaskItem"
import AddTaskForm from "../components/AddTaskForm"

function TaskPage() {

    const tasks = [];

    const hasError = false;
    return (
        <div>
            <h2>My Tasks</h2>
            <AddTaskForm/>
            {hasError && <p>Something went wrong. Please try again</p>}
            {!hasError && tasks.length === 0 && (<p>No tasks yet. Add your first task</p>)}
            {!hasError && tasks.length > 0 && (<TaskList/>)}
        </div>
    )
}

export default TaskPage