import { Component } from "react";
import Modal from "../Modal";
import axios from "axios";
import "../../../node_modules/bootstrap/dist/css/bootstrap.min.css";
import './index.css'
import { IoAddCircleOutline } from "react-icons/io5";
import StudentTable from "./StudentTable";
import StudentDetailsModal from "./StudentDetailsModal";
import Pagination from "./Pagination";

class SmsList extends Component {
  state = {
    smsList: [],
    studentName:"",
    studentAddress:"",
    studentEmail:"",
    studentRollNo:"",
    addStudentBtn:false,
    currentApiCall:"",
    method:"post",
    updateId:null,
    springStudentsApiCallUrl:"http://localhost:8080/api/students",
    modalState:"close",
    searchTerm: "",
    sortKey: "studentRollNo",
    sortOrder: "asc",
    // --- Pagination state ---
    currentPage: 1,
    studentsPerPage: 5,
    showStudent: null, // To hold the selected student for details view
  };


  componentDidMount() {
    this.getAllStudents()
  }

  getAllStudents = () =>{
    console.log("get all students api called");
    this.setState({currentApiCall:"getStudents"})
      axios
        .get("http://localhost:8080/api/students")
        .then((response) => {
          console.log(response);
          const data = response.data;
          console.log(data);
          this.setState({ smsList: data, currentApiCall:"addStudent" });
        })
        .catch((error) => {
          console.log("error", error);
        });
  }

  onChangeGetStudentRollNo = (event) => {
    // console.log(event.target.value);
    const studentRollNo = event.target.value;
    this.setState({studentRollNo:studentRollNo});
  }
  onChangeGetStudentName = (event) => {
    // console.log(event.target.value);
    const studentName = event.target.value;
    this.setState({studentName:studentName});
  }
  onChangeGetStudentAddress = (event) => {
    const studentAddress = event.target.value;
    this.setState({studentAddress:studentAddress});
  }
  onChangeGetStudentEmail = (event) => {
    const studentEmail = event.target.value;
    this.setState({studentEmail:studentEmail});
  }

  studentApiCall = (data) =>{
    const postData = JSON.stringify(data);
    const method = this.state.method;
    axios({
      method: method,
      url: this.state.springStudentsApiCallUrl,
      data: postData,
      headers: {
        'Content-Type': 'application/json'
      }
    })
    .then((response) => {
      console.log("post response", response);
      this.getAllStudents();
      this.setState({
        studentRollNo: "",
        studentName: "",
        studentAddress: "",
        studentEmail: "",
        currentApiCall: "addStudent",
        addStudentBtn:false
      });
    })
    .catch((error) => {
      console.error("Error adding student", error);
      this.setState({ currentApiCall: "" });
    });
  }

  apiCall = () =>{
    const {studentRollNo,studentName,studentAddress,studentEmail} = this.state;
    const data = {studentRollNo,studentName,studentAddress,studentEmail};
    this.studentApiCall(data);
  }

  addApiCall = () =>{
    this.setState({currentApiCall:"addStudent",method:"post",springStudentsApiCallUrl:"http://localhost:8080/api/students"});
    this.apiCall();
  }

  updateStudent = (id) =>{
    const updateApiUrl = "http://localhost:8080/api/students/"+id;
    this.setState({
      currentApiCall:"updateStudent",
      method:"put",updateId:id,
      springStudentsApiCallUrl:updateApiUrl,
      addStudentBtn:true,
    });
    this.getStudentByIdApiCall(id);
  }

  getStudentByIdApiCall = (id) =>{

    axios
        .get("http://localhost:8080/api/students/"+id)
        .then((response) => {
          console.log(response);
          const data = response.data;
          console.log(data);
          this.setState({
            studentRollNo:data.studentRollNo,
            studentAddress:data.studentAddress,
            studentName:data.studentName,
            studentEmail:data.studentEmail
          })
        })
        .catch((error) => {
          console.log("error", error);
        });
  }

  updateApiCall = () => {
    this.apiCall();
  }


  handleApiCall = () =>{
    const {currentApiCall} = this.state;
    console.log(this.state.currentApiCall);
    switch(currentApiCall){
      case "addStudent":
        this.addApiCall();
        break;
      case "updateStudent":
        this.updateApiCall();
        break;
      default:
        return;
    }
  }

  clickAddStudent = (value,method,modal) => {
    this.setState({
      addStudentBtn:value, 
      method:method,
      modalState:modal
    })
  }

  cancelAddStudent = (value) =>{
    this.setState({
      addStudentBtn:value,
      studentName:"",
      studentAddress:"",
      studentRollNo:"",
      studentEmail:"",
      springStudentsApiCallUrl:"http://localhost:8080/api/students"
    })
  }


  deleteStudent = (id) => {
    axios
        .delete("http://localhost:8080/api/students/"+id)
        .then((response) => {
          console.log(response);
          this.getAllStudents();          
        })
        .catch((error) => {
          console.log("error", error);
        });
  }


  // --- New handlers for search and sort ---
  handleSearchChange = (event) => {
    this.setState({ searchTerm: event.target.value });
  };

  handleSortKeyChange = (event) => {
    this.setState({ sortKey: event.target.value });
  };

  handleSortOrderChange = (event) => {
    this.setState({ sortOrder: event.target.value });
  };

  // --- Pagination handlers ---
  handlePageChange = (pageNumber) => {
    this.setState({ currentPage: pageNumber });
  };

  handleShowStudent = (student) => {
    this.setState({ showStudent: student });
  };

  handleCloseStudent = () => {
    this.setState({ showStudent: null });
  };

  render() {
    const {
      smsList, studentName, studentEmail, studentAddress, studentRollNo, method,
      searchTerm, sortKey, sortOrder, currentPage, studentsPerPage, showStudent
    } = this.state;

    // --- Filter and sort logic ---
    const filteredList = smsList.filter(student =>
      student.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentRollNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentAddress.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentEmail.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const sortedList = filteredList.sort((a, b) => {
      let valA = a[sortKey] ? a[sortKey].toString().toLowerCase() : "";
      let valB = b[sortKey] ? b[sortKey].toString().toLowerCase() : "";
      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    // --- Pagination logic ---
    const indexOfLastStudent = currentPage * studentsPerPage;
    const indexOfFirstStudent = indexOfLastStudent - studentsPerPage;
    const currentStudents = sortedList.slice(indexOfFirstStudent, indexOfLastStudent);
    const totalPages = Math.ceil(sortedList.length / studentsPerPage);

    return (
      <div className="sms-list-container">
        {/* --- Search and Sort Controls --- */}
        <div className="filter-controls" style={{display: "flex", gap: "1rem", marginBottom: "1rem"}}>
          <input
            type="text"
            placeholder="Search students..."
            value={searchTerm}
            onChange={this.handleSearchChange}
            className="form-control"
            style={{maxWidth: "200px"}}
          />
          <select value={sortKey} onChange={this.handleSortKeyChange} className="form-select" style={{maxWidth: "150px"}}>
            <option value="studentRollNo">Roll No</option>
            <option value="studentName">Name</option>
            <option value="studentAddress">Address</option>
            <option value="studentEmail">Email</option>
          </select>
          <select value={sortOrder} onChange={this.handleSortOrderChange} className="form-select" style={{maxWidth: "120px"}}>
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
        {/* --- End Search and Sort Controls --- */}
        {this.state.addStudentBtn ? <Modal 
        smsList = {smsList} 
        studentName={studentName}
        studentAddress={studentAddress}
        studentEmail={studentEmail}
        studentRollNo = {studentRollNo}
        method = {method}
        clickAddStudent = {this.clickAddStudent}
        cancelAddStudent = {this.cancelAddStudent}
        onChangestudentRollNo = {this.onChangeGetStudentRollNo}
        onChangestudentName = {this.onChangeGetStudentName}
        onChangestudentAddress = {this.onChangeGetStudentAddress}
        onChangestudentEmail = {this.onChangeGetStudentEmail}
        handleApiCall={this.handleApiCall}
        /> : <div className="addStudent-container">
                  {/* <IoAddCircleOutline className="add-icon"/> */}
                  <button className="addStudent-btn" onClick={()=>this.clickAddStudent(true,"post","open")}>Add Students</button>
          </div>
      }

        <StudentDetailsModal student={showStudent} onClose={this.handleCloseStudent} />

        <StudentTable
          students={currentStudents}
          onUpdate={this.updateStudent}
          onDelete={this.deleteStudent}
          onShow={this.handleShowStudent}
        />

        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={this.handlePageChange}
        />
      </div>
    );
  }
}
export default SmsList;
