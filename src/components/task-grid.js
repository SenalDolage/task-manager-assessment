import React, { useState, useEffect } from "react";
import { Badge, Table } from "react-bootstrap";
import EditTaskModal from "./edit-task-modal";

const TaskGrid = () => {
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);

  useEffect(() => {
    // Load tasks from localStorage on component mount
    const storedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    setTasks(storedTasks);
  }, []);

  const handleRowClick = (task) => {
    setSelectedTask(task);
    setShowEditModal(true);
  };

  const handleSave = (updatedTask) => {
    const updatedTasks = tasks.map((t) =>
      t === selectedTask ? updatedTask : t,
    );
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  return (
    <div>
      <EditTaskModal
        show={showEditModal}
        onHide={() => setShowEditModal(false)}
        taskData={selectedTask}
        onSave={handleSave}
      />

      {tasks.length === 0 ? (
        <p>No tasks saved yet.</p>
      ) : (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>#</th>
              <th>Task Name</th>
              <th>Project</th>
              <th>Description</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Requested By</th>
              <th>Assigned To</th>
              <th>Status</th>
              <th>Workloads</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task, index) => (
              <tr key={index} onClick={() => handleRowClick(task)}>
                <td>{index + 1}</td>
                <td>{task.taskName}</td>
                <td>{task.project}</td>
                <td>{task.description}</td>
                <td>{task.startDate}</td>
                <td>{task.endDate}</td>
                <td>{task.requestedBy}</td>
                <td>{task.assignedTo}</td>
                <td>
                  {(() => {
                    switch (task.status) {
                      case "Open":
                        return <Badge bg="primary">{task.status}</Badge>;
                      case "In-Progress":
                        return <Badge bg="warning">{task.status}</Badge>;
                      case "Blocked":
                        return <Badge bg="danger">{task.status}</Badge>;
                      case "Completed":
                        return <Badge bg="success">{task.status}</Badge>;
                      default:
                        return task.status;
                    }
                  })()}
                </td>
                <td>
                  {task.workloads && task.workloads.length > 0 ? (
                    <ul>
                      {task.workloads.map((w, i) => (
                        <li className="mb-3 border-bottom border-3" key={i}>
                          {w.startDate} <span className="fw-bold">To</span> <span className="d-block">{w.endDate}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    "No workloads"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
};

export default TaskGrid;
