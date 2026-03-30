import pkg from "cloudinary";
const { v2: cloudinary } = pkg;
import { CloudinaryStorage } from "multer-storage-cloudinary";
import multer from "multer";

cloudinary.config({
  cloud_name: "du25wfdfx",
  api_key: "663732962237992",
  api_secret: "JKERA5qFzF-dW3pdeyFlGkXQguY",
});

const ProductStorageConfig = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "Product_Management_System",
    format: () => "png",
    public_id: (req, file) => {
      return Date.now() + "-" + file.originalname;
    },
  },
});

const ProductStorage = multer({ storage: ProductStorageConfig });

export { ProductStorage };
