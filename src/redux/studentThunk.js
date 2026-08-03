import axios from "axios";

const API = "http://localhost:3000/students";

export const getStudents = () => {
  return async (dispatch) => {

    const res = await axios.get(API);

    dispatch({
      type: "GET_STUDENTS",
      payload: res.data,
    });

  };
};

export const addStudent = (student) => {
  return async (dispatch) => {

    await axios.post(API, student);

    dispatch(getStudents());

  };
};

export const updateStudent = (id, student) => {
  return async (dispatch) => {

    await axios.put(`${API}/${id}`, student);

    dispatch(getStudents());

  };
};

export const deleteStudent = (id) => {
  return async (dispatch) => {

    await axios.delete(`${API}/${id}`);

    dispatch(getStudents());

  };
};