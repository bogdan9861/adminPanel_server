const { prisma } = require("../prisma/prisma.client");
const uploadFile = require("../utlls/uploadFile");

const createPromo = async (req, res) => {
  try {
    const { title, description } = req.body;
    const file = req.file;

    if (!file) {
      res.status(400).json({ message: "Image is required" });
    }

    uploadFile(file.path).then(async (file) => {
      try {
        const promo = await prisma.promotion.create({
          data: {
            title,
            description,
            imageUrl: file.url,
            authorId: req.user.id,
          },
        });

        res.status(201).json(promo);
      } catch (error) {
        console.log(error);

        res.status(500).json({ message: "Failed to load file" });
      }
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const editPromo = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;
    const file = req.file;

    console.log(id);

    const currentPromos = await prisma.promotion.findFirst({
      where: {
        id,
      },
    });

    if (!currentPromos) {
      return res
        .status(404)
        .json({ message: "Cannot find promotions with specified id" });
    }

    if (file) {
      uploadFile(file?.path).then(async (file) => {
        try {
          const promos = await prisma.promotion.update({
            where: {
              id,
            },
            data: {
              id,
              title: title || currentPromos.title,
              description: description || currentPromos.description,
              imageUrl: file.url,
              status: status || currentPromos.status,
            },
          });

          res.status(201).json(promos);
        } catch (error) {
          res.status(500).json({ message: "Failed to load image" });
        }
      });
    } else {
      const promos = await prisma.promotion.update({
        where: {
          id,
        },
        data: {
          title: title || currentPromos.title,
          description: description || currentPromos.description,
          status: status || currentPromos.status,
        },
      });

      res.status(201).json(promos);
    }
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "Server error" });
  }
};

const getPromo = async (req, res) => {
  try {
    const promos = await prisma.promotion.findMany();

    return res.status(200).json(promos);
  } catch (error) {
    console.log(error);
    
    res.status(500).json({ message: "Server error" });
  }
};

const deletePromo = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.promotion.delete({
      where: {
        id,
      },
    });

    res.status(204);
  } catch (error) {
    console.log(error);
    
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  createPromo,
  getPromo,
  editPromo,
  deletePromo,
};
