
package com.studentmanagementsystem.sms;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.Arrays;

import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.studentmanagementsystem.sms.controller.com.studentmanagementsystem.sms.controller.StudentController;
import com.studentmanagementsystem.sms.model.Student;
import com.studentmanagementsystem.sms.service.StudentService;

@WebMvcTest(StudentController.class)
public class StudentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private StudentService studentService;

    private final ObjectMapper objectMapper = new ObjectMapper();

    @Test
    public void testCreateStudent() throws Exception {
    	 Student updatedStudent  = new Student(001L, "Sathwik", "Sathwik", "sathwik@example.com","");

        Mockito.when(studentService.createStudent(Mockito.any(Student.class))).thenReturn(updatedStudent);

        mockMvc.perform(post("/api/students")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(updatedStudent)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.studentRollNo").value("Sathwik"))
                .andExpect(jsonPath("$.studentName").value("Sathwik"));
    }

    @Test
    public void testGetStudentById() throws Exception {
        Student student = new Student(001L, "Sathwik", "Sathwik", "sathwik@example.com", "");

        Mockito.when(studentService.getStudentBYId(1L)).thenReturn(student);

        mockMvc.perform(get("/api/students/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.studentName").value("Sathwik"));
    }

    @Test
    public void testGetAllStudents() throws Exception {
        Student student1 = new Student(01L, "Sathwik", "Chennai", "sathwik@example.com","");
        Student student2 = new Student(002L, "Kiran", "Hyderabad", "kiran@example.com","");

        Mockito.when(studentService.getAllStudents()).thenReturn(Arrays.asList(student1, student2));

        mockMvc.perform(get("/api/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.size()").value(2));
    }

    @Test
    public void testUpdateStudent() throws Exception {
        Student updatedStudent = new Student(001L, "Sathwik Updated", "Sathwik Updated", "sathwik@example.com","");

        Mockito.when(studentService.updateStudent(Mockito.eq(1L), Mockito.any(Student.class))).thenReturn(updatedStudent);

        mockMvc.perform(put("/api/students/1")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(updatedStudent)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.studentName").value("Sathwik Updated"));
    }

    @Test
    public void testDeleteStudent() throws Exception {
        Mockito.doNothing().when(studentService).deleteStudent(1L);

        mockMvc.perform(delete("/api/students/1"))
                .andExpect(status().isOk());
    }
}
