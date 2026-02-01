const Todo=require("../models/Todo")

const createTodo = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Title and description are required",
      });
    }

    const todo = await Todo.create({
      title,
      description,
      userId: req.userId, // from Auth middleware
    });

    res.status(201).json({
      success: true,
      data: todo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating todo",
    });
  }
};

module.exports={createTodo};
