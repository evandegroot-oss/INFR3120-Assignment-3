// Import the Assignment model to interact with assignment documents in MongoDB.
const Assignment = require('../models/assignment');

// Display all assignments
exports.list = async function(req, res, next) {

    try {

        // Retrieve all assignments stored in the MongoDB collection.
        const assignments = await Assignment.find({});

        // Render the assignments page and pass the retrieved assignments to the view.
        res.render('assignments/index', {
            title: 'My Assignments',
            assignments: assignments
        });

    } catch (error) {

        // Pass any errors to the Express error-handling middleware.
        next(error);
    }

};

// Display the create assignment form
exports.showCreate = function(req, res) {

    // Display the create assignment page.
    res.render('assignments/create', {
        title: 'Create Assignment'
    });

};

// Save a new assignment
exports.create = async function(req, res, next) {

    try {

        // Create a new assignment using the information submitted through the form.
        // req.body contains the values entered by the user.
        const assignment = new Assignment({
            assignmentName: req.body.assignmentName,
            course: req.body.course,
            description: req.body.description,
            dueDate: req.body.dueDate,
            status: req.body.status
        });

        // Save the new assignment document to MongoDB.
        await assignment.save();

        // Redirect the user to the assignments page after successfully saving.
        res.redirect('/assignments');

    } catch (error) {

        // Pass any errors to the Express error-handling middleware.
        next(error);
    }

};

// Display the edit assignment form
exports.showEdit = async function(req, res, next) {

    try {

        // Find the selected assignment using its MongoDB document ID.
        // The ID is received from the URL through req.params.id.
        const assignment = await Assignment.findById(req.params.id);

        // Check whether the requested assignment exists.
        if (!assignment) {
            return res.status(404).send('Assignment not found');
        }

        // Render the edit page and pass the existing assignment information to the form.
        res.render('assignments/edit', {
            title: 'Edit Assignment',
            assignment: assignment
        });

    } catch (error) {

        // Pass any errors to the Express error-handling middleware.
        next(error);
    }

};

// Update an existing assignment
exports.update = async function(req, res, next) {

    try {

        // Find the assignment by its MongoDB ID and update it with the submitted form data.
        const assignment = await Assignment.findByIdAndUpdate(
            req.params.id,
            {
                assignmentName: req.body.assignmentName,
                course: req.body.course,
                description: req.body.description,
                dueDate: req.body.dueDate,
                status: req.body.status
            },

            // Run the schema validation rules when updating an assignment.
            { runValidators: true }
        );

        // Check whether the requested assignment exists.
        if (!assignment) {
            return res.status(404).send('Assignment not found');
        }

        // Redirect the user to the assignments page after successfully updating.
        res.redirect('/assignments');

    } catch (error) {

        // Pass any errors to the Express error-handling middleware.
        next(error);
    }

};

// Delete an existing assignment
exports.delete = async function(req, res, next) {

    try {

        // Find the selected assignment by its MongoDB ID and delete it from the collection.
        const assignment = await Assignment.findByIdAndDelete(req.params.id);

        // Check whether the requested assignment exists.
        if (!assignment) {
            return res.status(404).send('Assignment not found');
        }

        // Redirect the user to the assignments page after successfully deleting.
        res.redirect('/assignments');

    } catch (error) {

        // Pass any errors to the Express error-handling middleware.
        next(error);
    }

};
