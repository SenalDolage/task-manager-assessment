import React, { useState } from "react";
import { Modal, Form, Row, Col, Button } from "react-bootstrap";

const AddTaskModal = (props) => {
  const [task, setTask] = useState({
    taskName: "",
    description: "",
    startDate: "",
    endDate: "",
    requestedBy: "",
    assignedTo: "",
    status: "",
    project: "",
    workloads: [],
  });

  // Handle changes to task fields
  const handleChange = (field, value) => {
    setTask((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Get existing tasks from localStorage
    const existingTasks = JSON.parse(localStorage.getItem("tasks") || "[]");

    // Add current task
    const updatedTasks = [...existingTasks, task];

    // Save back to localStorage
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    console.log(task);

    // Optionally reset form
    setTask({
      taskName: "",
      description: "",
      startDate: "",
      endDate: "",
      requestedBy: "",
      assignedTo: "",
      status: "",
      project: "",
      workloads: [],
    });

    alert("Task saved!");
  };

  // Handle adding a new workload
  const handleAddWorkload = () => {
    setTask((prev) => ({
      ...prev,
      workloads: [...prev.workloads, { startDate: "", endDate: "" }],
    }));
    console.log(task);
  };

  // Handle changes to workload fields
  const handleWorkloadChange = (index, field, value) => {
    setTask((prev) => {
      const updatedWorkloads = [...prev.workloads];
      updatedWorkloads[index] = {
        ...updatedWorkloads[index],
        [field]: value,
      };

      return {
        ...prev,
        workloads: updatedWorkloads,
      };
    });
  };

  return (
    <Modal
      {...props}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title id="contained-modal-title-vcenter">
          Add a New Task
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          {/* Task name */}
          <Row className="mb-3">
            <Col md={6}>
              <Form.Group controlId="taskName" required>
                <Form.Label>Task Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter task name"
                  value={task.taskName}
                  onChange={(e) => handleChange("taskName", e.target.value)}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group controlId="taskName" required>
                <Form.Label>Project</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter project name"
                  value={task.project}
                  onChange={(e) => handleChange("project", e.target.value)}
                  required
                />
              </Form.Group>
            </Col>
          </Row>

          {/* Description */}
          <Row className="mb-3">
            <Col>
              <Form.Group controlId="description">
                <Form.Label>Description</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={task.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                />
              </Form.Group>
            </Col>
          </Row>

          {/* Dates */}
          <Row className="mb-3">
            <Col md={6}>
              <Form.Group controlId="startDate">
                <Form.Label>Start Date</Form.Label>
                <Form.Control
                  type="date"
                  value={task.startDate}
                  onChange={(e) => handleChange("startDate", e.target.value)}
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group controlId="endDate">
                <Form.Label>End Date</Form.Label>
                <Form.Control
                  type="date"
                  value={task.endDate}
                  onChange={(e) => handleChange("endDate", e.target.value)}
                />
              </Form.Group>
            </Col>
          </Row>

          {/* Dropdowns */}
          <Row className="mb-3">
            <Col md={6}>
              <Form.Group controlId="requestedBy">
                <Form.Label>Requested By</Form.Label>
                <Form.Select
                  value={task.requestedBy}
                  onChange={(e) => handleChange("requestedBy", e.target.value)}
                >
                  <option value="">Select a user</option>
                  <option value="Client A">Client A</option>
                  <option value="Manager A">Manager A</option>
                  <option value="Manager B">Manager B</option>

                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group controlId="assignedTo">
                <Form.Label>Assigned To</Form.Label>
                <Form.Select
                  value={task.assignedTo}
                  onChange={(e) => handleChange("assignedTo", e.target.value)}
                >
                  <option value="">Select a user</option>
                  <option value="John">John</option>
                  <option value="Jane">Jane</option>
                  <option value="Peter">Peter</option>
                  <option value="Doe">Doe</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <Row className="mb-4">
            <Col md={6}>
              <Form.Group controlId="status">
                <Form.Label>Status</Form.Label>
                <Form.Select
                  value={task.status}
                  onChange={(e) => handleChange("status", e.target.value)}
                >
                  <option value="">Select a status</option>
                  <option value="Open">Open</option>
                  <option value="In-Progress">In Progress</option>
                  <option value="Blocked">Blocked</option>
                  <option value="Completed">Completed</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <div className="border-top"></div>
          <span className="fw-bold">Workloads</span>

          {/* Workloads */}
          <div className="workloads my-4">
            {task.workloads.map((workload, index) => (
              <Row className="mb-3" key={index}>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Workload Start Date</Form.Label>
                    <Form.Control
                      type="date"
                      value={workload.startDate}
                      onChange={(e) =>
                        handleWorkloadChange(index, "startDate", e.target.value)
                      }
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Workload End Date</Form.Label>
                    <Form.Control
                      type="date"
                      value={workload.endDate}
                      onChange={(e) =>
                        handleWorkloadChange(index, "endDate", e.target.value)
                      }
                    />
                  </Form.Group>
                </Col>
              </Row>
            ))}
          </div>

          <div className="d-flex justify-content-between align-items-center">
            <Button variant="primary" onClick={handleAddWorkload}>
              + Add Workload
            </Button>

            {/* Submit */}
            <Button
              variant="success"
              type="submit"
              onClick={handleSubmit}
              disabled={
                !task.taskName ||
                !task.description ||
                !task.startDate ||
                !task.endDate ||
                !task.project
              }
            >
              Save Task
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default AddTaskModal;
