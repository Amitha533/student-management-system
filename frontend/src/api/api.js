import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api';

export const getStudents = () => axios.get(`${BASE_URL}/students`);
export const addStudent = (student) =>
  axios.post(`${BASE_URL}/students`, student);
export const deleteStudent = (id) =>
  axios.delete(`${BASE_URL}/students/${id}`);

export const getCourses = () => axios.get(`${BASE_URL}/courses`);
export const addCourse = (course) =>
  axios.post(`${BASE_URL}/courses`, course);
export const deleteCourse = (id) =>
  axios.delete(`${BASE_URL}/courses/${id}`);

export const getMarks = () => axios.get(`${BASE_URL}/marks`);
export const addMark = (mark) =>
  axios.post(`${BASE_URL}/marks`, mark);
export const deleteMark = (id) =>
  axios.delete(`${BASE_URL}/marks/${id}`);