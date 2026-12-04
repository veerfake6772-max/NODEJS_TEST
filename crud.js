const mongoose = require('mongoose');
const { connectDB } = require('./db');


const studentSchema = mongoose.Schema({
    name: {
        type: String,
        minlength: 3,
        maxlength: 20,
        required: [true, "Name is required"]
    },

    email: {
        type: String,
        unique: true,
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        required: true
    },
    grade: {
        type: String,
        enum: ["A", "B", "C"],
        required: true
    },
    age: {
        type: Number,
        min: 5,
        max: 100,
        required: true
    },
    gender: {
        type: String,
        enum: ["Male", "Female", "Other"],
        required: true
    },
    Subjects: {
        type: String,
        required: true
    },
    add: {
        type: String,
        minlength: 10
    }
}, { timestamps: true })


const studentModel = mongoose.model("student", studentSchema)
connectDB()

async function addStudent(ename,eemail,egrade,eage,egender,esub,eadd) {

    try {
        const data = await studentModel.insertOne({ name: ename, email: eemail, grade:egrade, age:eage, gender: egender, Subjects: esub, add: eadd })
        console.log(data);
    } catch (error) {
        console.log(error);
        
    }

}
// addStudent("Harry","harry@gmail.com","B",27,"Male","PHP","Borivali East");

async function displayStudents() {
    try {
        const data = await studentModel.find();
        console.log(data);
        
    } catch (error) {
        console.log(error);
        
    }
}
// displayStudents()


async function updateStudents(ename,esubject) {
    try {
        const data = await studentModel.updateOne({name:ename},{$set:{Subjects:esubject}});
        console.log(data);
        
    } catch (error) {
        console.log(error);
        
    }
}
// updateStudents("Veer","Javascript")

async function deleteStudents() {
    try {
        const data = await studentModel.deleteOne({name:"Harry"})
        console.log(data);
        
    } catch (error) {
        console.log(error);
        
    }
}
deleteStudents()