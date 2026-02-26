import Employee from '../model/employee_model.js';

// Create Employee
export const create_data = async (req, res) => {
    try {

        const record = await Employee.create(req.body);

        return res.status(201).json({
            success: true,
            message: "Employee Created Successfully",
            data: record
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }
};


// Get All Employees
export const All_employee = async (req, res) => {
    try {

        const all_record = await Employee.find();

        return res.status(200).json({
            success: true,
            count: all_record.length,
            data: all_record
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }
};


// Get Single Employee
export const get_single_employee = async (req, res) => {
    try {

        const single_data = await Employee.findById(req.params.id);

        if (!single_data) {
            return res.status(404).json({
                success: false,
                message: "Employee Not Found"
            });
        }

        return res.status(200).json({
            success: true,
            data: single_data
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }
};


// Update Employee
export const update_employee = async (req, res) => {
    try {

        const updated_data = await Employee.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updated_data) {
            return res.status(404).json({
                success: false,
                message: "Employee Not Found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Employee Updated Successfully",
            data: updated_data
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }
};


// Delete Employee
export const delete_employee = async (req, res) => {
    try {

        const deleted_data = await Employee.findByIdAndDelete(req.params.id);

        if (!deleted_data) {
            return res.status(404).json({
                success: false,
                message: "Employee Not Found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Employee Deleted Successfully"
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }
};