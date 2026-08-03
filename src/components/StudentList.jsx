import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getStudents, deleteStudent } from "../redux/studentThunk";

function StudentList({ setEditStudent }) {
  const dispatch = useDispatch();

  const students = useSelector(
    (state) => state.student.students
  );

  useEffect(() => {
    dispatch(getStudents());
  }, [dispatch]);

  return (
    <div className="table-responsive">

      <div className="d-flex justify-content-between align-items-center mb-3">

        <select className="form-select w-25">
          <option>All Class</option>
          <option>BCA</option>
          <option>BBA</option>
          <option>B.Com</option>
        </select>

        <input
          className="form-control w-25"
          placeholder="Search Student..."
        />

      </div>

      <table className="table table-bordered table-hover">

        <thead className="table-dark">

          <tr>
            <th>Photo</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Age</th>
            <th>Class</th>
            <th>Grade</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>

        </thead>

        <tbody>

          {students.map((student) => (

            <tr key={student.id}>

              <td>
                <img
                  src={student.image}
                  width="50"
                  height="50"
                  className="rounded-circle"
                  alt={student.name}
                />
              </td>

              <td>{student.name}</td>
              <td>{student.phone}</td>
              <td>{student.email}</td>
              <td>{student.age}</td>
              <td>{student.class}</td>
              <td>{student.grade}</td>

              <td>
                <button
                  className="btn btn-warning btn-sm"
                  onClick={() => setEditStudent(student)}
                >
                  Edit
                </button>
              </td>

              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => dispatch(deleteStudent(student.id))}
                >
                  Delete
                </button>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default StudentList;