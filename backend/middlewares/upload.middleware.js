import pkg from "cloudinary";
const { v2: cloudinary } = pkg;
import { CloudinaryStorage } from "multer-storage-cloudinary";
import multer from "multer";

cloudinary.config({
  cloud_name: "du25wfdfx",
  api_key: "776938792858176",
  api_secret: "aahbMbr6eA4sBxqIjOMxCGfirEI",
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
