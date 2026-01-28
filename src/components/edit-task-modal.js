import React, { useState, useEffect } from "react";
import { Modal, Form, Row, Col, Button } from "react-bootstrap";

const EditTaskModal = ({ show, onHide, taskData, onSave }) => {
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

  // Prefill modal when taskData changes
  useEffect(() => {
    if (taskData) {
      setTask(taskData);
    }
  }, [taskData]);

  // Generic handler for task fields
  const handleChange = (field, value) => {
    setTask((prev) => ({ ...prev, [field]: value }));
  };

  // Add workload dynamically
  const handleAddWorkload = () => {
    setTask((prev) => ({
      ...prev,
      workloads: [...prev.workloads, { startDate: "", endDate: "" }],
    }));
  };

  // Update workload by index
  const handleWorkloadChange = (index, field, value) => {
    setTask((prev) => {
      const updatedWorkloads = [...prev.workloads];
      updatedWorkloads[index] = {
        ...updatedWorkloads[index],
        [field]: value,
      };
      return { ...prev, workloads: updatedWorkloads };
    });
  };

  // Save changes
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(task); // Pass updated task back to parent
    onHide(); // Close modal
  };

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>Edit Task</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Row className="mb-3">
            <Col md={6}>
              <Form.Group>
                <Form.Label>Task Name</Form.Label>
                <Form.Control
                  type="text"
                  value={task.taskName}
                  onChange={(e) => handleChange("taskName", e.target.value)}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Project</Form.Label>
                <Form.Control
                  type="text"
                  value={task.project}
                  onChange={(e) => handleChange("project", e.target.value)}
                />
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Description</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={2}
                  value={task.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>Status</Form.Label>
                <Form.Select
                  value={task.status}
                  onChange={(e) => handleChange("status", e.target.value)}
                >
                  <option value="Open">Open</option>
                  <option value="In-Progress">In Progress</option>
                  <option value="Blocked">Blocked</option>
                  <option value="Completed">Completed</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
          <Row className="mb-3">
            <Col md={6}>
              <Form.Group>
                <Form.Label>Start Date</Form.Label>
                <Form.Control
                  type="date"
                  value={task.startDate}
                  onChange={(e) => handleChange("startDate", e.target.value)}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>End Date</Form.Label>
                <Form.Control
                  type="date"
                  value={task.endDate}
                  onChange={(e) => handleChange("endDate", e.target.value)}
                />
              </Form.Group>
            </Col>
          </Row>

          <Row className="mb-3">
            <Col md={6}>
              <Form.Group>
                <Form.Label>Requested By</Form.Label>
                <Form.Select
                  value={task.requestedBy}
                  onChange={(e) => handleChange("requestedBy", e.target.value)}
                >
                  <option value="Client">Client</option>
                  <option value="Manager">Manager</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Assigned To</Form.Label>
                <Form.Select
                  value={task.assignedTo}
                  onChange={(e) => handleChange("assignedTo", e.target.value)}
                >
                  <option value="John">John</option>
                  <option value="Jane">Jane</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <div className="border-top my-3" />

          {/* Workloads */}
          {task.workloads.map((w, i) => (
            <Row className="mb-3" key={i}>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Workload Start Date</Form.Label>
                  <Form.Control
                    type="date"
                    value={w.startDate}
                    onChange={(e) =>
                      handleWorkloadChange(i, "startDate", e.target.value)
                    }
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Workload End Date</Form.Label>
                  <Form.Control
                    type="date"
                    value={w.endDate}
                    onChange={(e) =>
                      handleWorkloadChange(i, "endDate", e.target.value)
                    }
                  />
                </Form.Group>
              </Col>
            </Row>
          ))}

          <div className="d-flex justify-content-between align-items-center">
            <Button
              variant="primary"
              onClick={handleAddWorkload}
              className="mb-3"
            >
              + Add Workload
            </Button>

            <Button
              variant="success"
              type="submit"
              disabled={
                !task.taskName ||
                !task.description ||
                !task.startDate ||
                !task.endDate ||
                !task.project
              }
            >
              Save Changes
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default EditTaskModal;
