import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addStudent, updateStudent } from "../redux/studentThunk";

function StudentForm({ editStudent, setEditStudent }) {
  const dispatch = useDispatch();

  const [student, setStudent] = useState({
    name: "",
    phone: "",
    email: "",
    age: "",
    class: "",
    grade: "",
    image: "",
  });

  useEffect(() => {
    if (editStudent) {
      setStudent(editStudent);
    }
  }, [editStudent]);

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editStudent) {
      dispatch(updateStudent(editStudent.id, student));
      setEditStudent(null);
    } else {
      dispatch(addStudent(student));
    }

    setStudent({
      name: "",
      phone: "",
      email: "",
      age: "",
      class: "",
      grade: "",
      image: "",
    });
  };

  return (
    <form className="row g-2" onSubmit={handleSubmit}>

      <div className="col">
        <input
          className="form-control"
          placeholder="Name"
          name="name"
          value={student.name}
          onChange={handleChange}
        />
      </div>

      <div className="col">
        <input
          className="form-control"
          placeholder="Phone"
          name="phone"
          value={student.phone}
          onChange={handleChange}
        />
      </div>

      <div className="col">
        <input
          className="form-control"
          placeholder="Email"
          name="email"
          value={student.email}
          onChange={handleChange}
        />
      </div>

      <div className="col">
        <input
          className="form-control"
          placeholder="Age"
          name="age"
          value={student.age}
          onChange={handleChange}
        />
      </div>

      <div className="col">
        <input
          className="form-control"
          placeholder="Class"
          name="class"
          value={student.class}
          onChange={handleChange}
        />
      </div>

      <div className="col">
        <input
          className="form-control"
          placeholder="Grade"
          name="grade"
          value={student.grade}
          onChange={handleChange}
        />
      </div>

      <div className="col">
  <select
    className="form-select"
    name="image"
    value={student.image}
    onChange={handleChange}
  >
    <option value="">Select Image</option>
    <option value="/images/student1.jpg">Tisha</option>
    <option value="/images/student2.jpg">Akash</option>
    <option value="/images/ankita.jpeg">Ankita</option>
    {/* <option value="/images/student4.jpg">Student 4</option> */}
  </select>
</div>

      <div className="col">
        <button className="btn btn-success w-100">
          {editStudent ? "Update" : "Add"}
        </button>
      </div>

    </form>
  );
}

export default StudentForm;