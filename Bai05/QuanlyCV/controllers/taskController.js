
const Task = require('../models/Task');
const { ObjectId } = require('mongodb');

const priorities = ['low', 'medium', 'high'];
const statuses = ['pending', 'in_progress', 'completed'];

// Kiểm tra ID
const validId = (id) => ObjectId.isValid(id);

// Kiểm tra dữ liệu công việc
function validateTask(data, isUpdate = false) {
    if (!isUpdate && (!data.title || !data.deadline)) {
        return 'Tiêu đề và thời hạn không được để trống';
    }

    if (data.title !== undefined &&
        (typeof data.title !== 'string' || !data.title.trim())) {
        return 'Tiêu đề không hợp lệ';
    }

    if (data.description !== undefined &&
        typeof data.description !== 'string') {
        return 'Mô tả phải là chuỗi';
    }

    if (data.deadline !== undefined) {
        if (typeof data.deadline !== 'string' ||
            isNaN(Date.parse(data.deadline))) {
            return 'Thời hạn không hợp lệ';
        }
    }

    if (data.priority !== undefined &&
        !priorities.includes(data.priority)) {
        return 'Mức độ ưu tiên phải là low, medium hoặc high';
    }

    if (data.status !== undefined &&
        !statuses.includes(data.status)) {
        return 'Trạng thái không hợp lệ';
    }

    return null;
}

// GET: Lấy danh sách và lọc công việc
exports.getTasks = async (req, res) => {
    try {
        const { status, priority } = req.query;

        if (status && !statuses.includes(status)) {
            return res.status(400).json({
                message: 'Trạng thái lọc không hợp lệ'
            });
        }

        if (priority && !priorities.includes(priority)) {
            return res.status(400).json({
                message: 'Mức độ ưu tiên lọc không hợp lệ'
            });
        }

        const filter = {};

        if (status) filter.status = status;
        if (priority) filter.priority = priority;

        const tasks = await Task.getAll(filter);

        res.status(200).json({
            message: 'Lấy danh sách công việc thành công',
            data: tasks
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET: Xem chi tiết công việc
exports.getTaskById = async (req, res) => {
    try {
        const id = req.params.id;

        if (!validId(id)) {
            return res.status(400).json({
                message: 'ID không hợp lệ'
            });
        }

        const task = await Task.getById(new ObjectId(id));

        if (!task) {
            return res.status(404).json({
                message: 'Không tìm thấy công việc'
            });
        }

        res.status(200).json({
            message: 'Lấy công việc thành công',
            data: task
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// POST: Thêm công việc
exports.createTask = async (req, res) => {
    try {
        const error = validateTask(req.body);

        if (error) {
            return res.status(400).json({ message: error });
        }

        const task = {
            title: req.body.title.trim(),
            description: req.body.description || '',
            deadline: new Date(req.body.deadline),
            priority: req.body.priority || 'medium',
            status: req.body.status || 'pending'
        };

        const result = await Task.create(task);

        res.status(201).json({
            message: 'Thêm công việc thành công',
            data: {
                _id: result.insertedId,
                ...task
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// PUT: Cập nhật công việc
exports.updateTask = async (req, res) => {
    try {
        const id = req.params.id;

        if (!validId(id)) {
            return res.status(400).json({
                message: 'ID không hợp lệ'
            });
        }

        const error = validateTask(req.body, true);

        if (error) {
            return res.status(400).json({ message: error });
        }

        const data = {};

        if (req.body.title !== undefined)
            data.title = req.body.title.trim();

        if (req.body.description !== undefined)
            data.description = req.body.description;

        if (req.body.deadline !== undefined)
            data.deadline = new Date(req.body.deadline);

        if (req.body.priority !== undefined)
            data.priority = req.body.priority;

        if (req.body.status !== undefined)
            data.status = req.body.status;

        if (Object.keys(data).length === 0) {
            return res.status(400).json({
                message: 'Vui lòng nhập dữ liệu cần cập nhật'
            });
        }

        const result = await Task.update(
            new ObjectId(id),
            data
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: 'Không tìm thấy công việc'
            });
        }

        const updatedTask = await Task.getById(new ObjectId(id));

        res.status(200).json({
            message: 'Cập nhật công việc thành công',
            data: updatedTask
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE: Xóa công việc
exports.deleteTask = async (req, res) => {
    try {
        const id = req.params.id;

        if (!validId(id)) {
            return res.status(400).json({
                message: 'ID không hợp lệ'
            });
        }

        const result = await Task.delete(new ObjectId(id));

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: 'Không tìm thấy công việc'
            });
        }

        res.status(200).json({
            message: 'Xóa công việc thành công'
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
