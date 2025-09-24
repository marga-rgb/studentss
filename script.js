class Student {
    constructor(ID, studentName, program, age, address) {
        this.ID = ID;
        this.studentName = studentName;
        this.program = program;
        this.age = age;
        this.address = address;
    }
}

class StudentManager {
    constructor() {
        this.StudentInfo = []; 
        this.init();
    }

    init() {
        
        document.getElementById('studentForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.Add();
        });
        
        
        this.Display();
    }

    Add() {
      
        const id = document.getElementById('id').value;
        const name = document.getElementById('name').value;
        const program = document.getElementById('program').value;
        const age = document.getElementById('age').value;
        const address = document.getElementById('address').value;

      
        if (!id || !name || !program || !age || !address) {
            alert('Please fill all fields');
            return;
        }

        
        if (this.StudentInfo.some(student => student.ID === id)) {
            alert('Student ID already exists!');
            return;
        }

      
        const newStudent = new Student(id, name, program, parseInt(age), address);
        
       
        this.StudentInfo.push(newStudent);
        
     
        document.getElementById('studentForm').reset();
        
        
        this.Display();
        
        alert('Student added successfully!');
    }

    Display() {
        const displayElement = document.getElementById('studentDisplay');
        
        if (this.StudentInfo.length === 0) {
            displayElement.innerHTML = '<p>No students added yet.</p>';
            return;
        }

      
        const studentsHTML = this.StudentInfo.map(student => `
            <div class="student-item">
                <strong>ID:</strong> ${student.ID}<br>
                <strong>Name:</strong> ${student.studentName}<br>
                <strong>Program:</strong> ${student.program}<br>
                <strong>Age:</strong> ${student.age}<br>
                <strong>Address:</strong> ${student.address}
            </div>
        `).join('');

        displayElement.innerHTML = studentsHTML;
    }

   
    getAllStudents() {
        return this.StudentInfo;
    }

   
    findStudentById(id) {
        return this.StudentInfo.find(student => student.ID === id);
    }
}


const studentManager = new StudentManager();