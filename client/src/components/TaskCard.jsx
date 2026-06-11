const PRIORITY_CONFIG = {
  high:   { label: "High",   dot: "bg-red-400",    text: "text-red-400",    bg: "bg-red-400/10"   },
  medium: { label: "Medium", dot: "bg-yellow-400",  text: "text-yellow-400", bg: "bg-yellow-400/10" },
  low:    { label: "Low",    dot: "bg-green-400",   text: "text-green-400",  bg: "bg-green-400/10"  },
};

const STATUS_CONFIG = {
  "todo":        { label: "Todo",        color: "text-gray-400",  bg: "bg-gray-700/50"  },
  "in-progress": { label: "In Progress", color: "text-sky-400",   bg: "bg-sky-500/10"   },
  "done":        { label: "Done",        color: "text-green-400", bg: "bg-green-500/10" },
};

function isOverdue(due_date, status) {
  if (!due_date || status === "done") return false;
  return new Date(due_date) < new Date(new Date().toDateString());
}

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const priority = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.medium;
  const status = STATUS_CONFIG[task.status] || STATUS_CONFIG.todo;
  const overdue = isOverdue(task.due_date, task.status);

  const cycleStatus = () => {
    const order = ["todo", "in-progress", "done"];
    const next = order[(order.indexOf(task.status) + 1) % order.length];
    onStatusChange(task.id, next);
  };

  return (
    <div className={`card p-4 hover:border-gray-700 transition-all duration-200 group ${task.status === "done" ? "opacity-60" : ""}`}>
      <div className="flex items-start gap-3">
        {/* Checkbox / status toggle */}
        <button
          onClick={cycleStatus}
          title="Cycle status"
          className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all
            ${task.status === "done" ? "bg-green-500 border-green-500" : "border-gray-600 hover:border-sky-400"}`}
        >
          {task.status === "done" && (
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          )}
        </button>

        <div className="flex-1 min-w-0">
          {/* Title */}
          <p className={`font-medium text-sm leading-snug ${task.status === "done" ? "line-through text-gray-500" : "text-gray-100"}`}>
            {task.title}
          </p>

          {/* Description */}
          {task.description && (
            <p className="text-xs text-gray-500 mt-1 line-clamp-2">{task.description}</p>
          )}

          {/* Badges row */}
          <div className="flex items-center flex-wrap gap-2 mt-2.5">
            {/* Status */}
            <span className={`inline-flex items-center text-xs px-2 py-0.5 rounded-full font-medium ${status.bg} ${status.color}`}>
              {status.label}
            </span>

            {/* Priority */}
            <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium ${priority.bg} ${priority.text}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${priority.dot}`} />
              {priority.label}
            </span>

            {/* Due date */}
            {task.due_date && (
              <span className={`text-xs ${overdue ? "text-red-400 font-medium" : "text-gray-500"}`}>
                {overdue ? "⚠ " : ""}
                {new Date(task.due_date + "T00:00:00").toLocaleDateString("en-US", {
                  month: "short", day: "numeric",
                })}
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(task)}
            className="p-1.5 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"
            title="Edit"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
            </svg>
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-1.5 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors"
            title="Delete"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
