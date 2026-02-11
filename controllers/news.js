const { prisma } = require("../prisma/prisma.client");
const uploadFile = require("../utlls/uploadFile");

const createNews = async (req, res) => {
  try {
    const { title, content } = req.body;
    const file = req.file;

    if (!title || !content) {
      res.status(400).json({ message: "All fields are required" });
    }

    if (!file) {
      res.status(400).json({ message: "At least one file is required" });
    }

    uploadFile(file?.path).then(async (file) => {
      try {
        const news = await prisma.news.create({
          data: {
            title,
            content,
            authorId: req.user.id,
            imageUrl: file.url,
          },
        });

        res.status(201).json(news);
      } catch (error) {
        res.status(500).json({ message: "Failed to load image" });
      }
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "Server error" });
  }
};

const editNews = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, status } = req.body;
    const file = req.file;

    const currentNews = await prisma.news.findFirst({
      where: {
        id,
      },
    });

    if (!currentNews) {
      res.status(404).json({ message: "Cannot find news with specified id" });
    }

    if (file) {
      uploadFile(file?.path).then(async (file) => {
        try {
          const news = await prisma.news.update({
            where: {
              id,
            },
            data: {
              id,
              title: title || currentNews.title,
              content: content || currentNews.content,
              status: status || currentNews.status,
              imageUrl: file.url,
            },
          });

          res.status(201).json(news);
        } catch (error) {
          res.status(500).json({ message: "Failed to load image" });
        }
      });
    } else {
      const news = await prisma.news.update({
        where: {
          id,
        },
        data: {
          title: title || currentNews.title,
          content: content || currentNews.content,
          status: status || currentNews.status,
        },
      });

      res.status(201).json(news);
    }
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "Server error" });
  }
};

const deleteNews = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.news.delete({
      where: {
        id,
      },
    });

    res.status(204).json({ message: "success" });
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "Server error" });
  }
};

const getNews = async (req, res) => {
  try {
    const { title } = req.query;

    const where = {};

    if (title) {
      where.title = {
        contains: title,
      };
    }

    const news = await prisma.news.findMany({
      where,
    });

    res.status(200).json(news);
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "Server error" });
  }
};

const getNewsById = async (req, res) => {
  try {
    const { id } = req.params;

    const news = await prisma.news.findFirst({
      where: {
        id,
      },
    });

    res.status(200).json(news);
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  createNews,
  editNews,
  deleteNews,
  getNews,
  getNewsById,
};
