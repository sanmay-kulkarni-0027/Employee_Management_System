import React from 'react';

const TaskList = ({ data }) => {
  return (
    <div
      id="tasklist"
      className="py-5 p-5 overflow-x-auto flex items-center justify-start gap-5 flex-nowrap h-[55%] w-full mt-10"
    >
      {data?.tasks?.map((task, index) => {
        // Determine Status
        let status = "";
        let statusColor = "";

        if (task.completed) {
          status = "Completed";
          statusColor = "bg-green-600";
        } else if (task.failed) {
          status = "Failed";
          statusColor = "bg-red-600";
        } else if (task.active) {
          status = "In Progress";
          statusColor = "bg-yellow-500";
        } else {
          status = "Pending";
          statusColor = "bg-gray-500";
        }

        return (
          <div
            key={index}
            className="flex-shrink-0 h-full w-[300px] bg-red-400 rounded-xl p-5"
          >
            {/* Top Row */}
            <div className="flex justify-between items-center">
              <h3 className="bg-red-600 text-sm px-3 py-1 rounded">
                {task.category}
              </h3>
              <h4 className="text-sm">{task.date}</h4>
            </div>

            {/* Title */}
            <h2 className="mt-5 text-2xl font-semibold">{task.title}</h2>

            {/* Description */}
            <p className="text-sm mt-2">{task.description}</p>

            {/* Status */}
            <div className="mt-3 flex gap-2 flex-wrap">
              <span
                className={`${statusColor} text-white text-xs px-3 py-1 rounded`}
              >
                {status}
              </span>

              {/* New Task Label */}
              {task.newTask && (
                <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded">
                  New Task
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TaskList;
