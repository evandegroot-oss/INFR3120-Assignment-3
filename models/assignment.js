const mongoose = require('mongoose');
// Define the structure and validation rules for assignment documents in MongoDB.
const assignmentSchema = new mongoose.Schema({
    assignmentName: {
        type: String,
        required: true
    },

    course: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    dueDate: {
        type: Date,
        required: true
    },
    // Restrict assignment status to three options and set Not Started as the default.
    status: {
        type: String,
        enum: ['Not Started', 'In Progress', 'Completed'],
        default: 'Not Started'
    }

});
// Export the Assignment model so it can be used in other parts of the application.
module.exports = mongoose.model('Assignment', assignmentSchema);