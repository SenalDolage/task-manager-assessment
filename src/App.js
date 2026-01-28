import React, { useState } from "react";
import "./App.css";
import { Container, Button } from "react-bootstrap";
import TaskGrid from "./components/task-grid";
import AddTaskModal from "./components/add-task-modal";

function App() {
  const [modalShow, setModalShow] = useState(false);

  return (
    <div className="App">

      {/* Header */}
      <div className="mb-4 text-end bg-dark p-3 text-center text-white">
        <h1>Task Manager</h1>
      </div>

      {/* Main Content */}
      <Container>

        {/* Add Task Button and Modal */}
        <div className="mb-4 text-end">
          <Button variant="primary" onClick={() => setModalShow(true)}>
            Add Task +
          </Button>

          <AddTaskModal show={modalShow} onHide={() => setModalShow(false)} />
        </div>

        {/* Task Grid */}
        <TaskGrid />
      </Container>
    </div>
  );
}

export default App;
