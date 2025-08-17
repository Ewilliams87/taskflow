export default function TaskCard({ task, onToggle, onDelete }) {
  return (
    <div className={`p-4 rounded-lg shadow hover:shadow-lg transition flex justify-between items-center
      ${task.completed ? "bg-green-50 border-green-400" : "bg-white border border-gray-200"}`}>
      <div>
        <h3 className={`font-semibold text-lg ${task.completed ? "line-through text-gray-400" : "text-gray-800"}`}>
          {task.title}
        </h3>
        {task.description && <p className="text-gray-500">{task.description}</p>}
        <p className="text-sm text-gray-400">Priority: {task.priority} | Due: {task.due_date}</p>
      </div>
      <div className="flex gap-2 items-center">
        <input type="checkbox" checked={task.completed} onChange={() => onToggle(task)} className="h-5 w-5" />
        <button onClick={() => onDelete(task)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
      </div>
    </div>
  );
}
