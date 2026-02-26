import mongoose from 'mongoose';

const employee_Schema = new mongoose.Schema({

    name: {
        type: String,
        required: [true, 'Please enter the name']
    },

    email: {
        type: String,
        required: [true, 'Please enter the email'],
        unique: true
    },

    position: {
        type: String,
        required: [true, 'Please enter the position']
    },

    age: {
        type: Number,
        required: [true, 'Please enter the age'],
        default: 20
    }

}, {
    timestamps: true
});

const Employee = mongoose.model("Employee", employee_Schema);

export default Employee;