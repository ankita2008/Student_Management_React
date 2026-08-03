import { useState } from "react";
import { useSelector } from "react-redux";
import StudentForm from "../components/StudentForm";
import StudentList from "../components/StudentList";

function Home() {
  const students = useSelector((state) => state.student.students);

  const [editStudent, setEditStudent] = useState(null);

  return (
    <div className="container mt-4">

      {/* Dashboard */}

      <div
        className="p-4 rounded text-white mb-4"
        style={{ background: "#6f42c1" }}
      >
        <div className="d-flex justify-content-between align-items-center">

          <div className="d-flex align-items-center">

            <img
              src="../images/ankita.jpeg"
              width="70"
              className="rounded-circle me-3"
            />

            <div>
              <h3>Satasiya Ankita</h3>
              <p className="mb-0">
                Student Management System
              </p>
            </div>

          </div>

          <div className="text-end">
            <h5>Total Students : {students.length}</h5>
            <h5>Classes : 3</h5>
            <h5>Grades : A / B / C</h5>
          </div>

        </div>
      </div>

      <div className="bg-white shadow rounded p-3 mb-4">

        <StudentForm
          editStudent={editStudent}
          setEditStudent={setEditStudent}
        />

      </div>

      <StudentList
        setEditStudent={setEditStudent}
      />

    </div>
  );
}

export default Home;