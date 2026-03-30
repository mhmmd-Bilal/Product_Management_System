Product Management System (MERN)

A full-stack Product Management application.This system allows comprehensive product lifecycle management, including categories, sub-categories, and multi-variant product handling.

🚀 Features

User Authentication: Secure signup and login using JWT and bcrypt password hashing.

Hierarchical Management: Create categories and sub-categories to organize products.

Advanced Product Catalog:
Add products with multiple images via Cloudinary.
Support for multi-variants (RAM, Price, Quantity) for each product.

User Experience:
Search products by name.
Filter products by sub-category.
Pagination for large product lists.
Persistent wishlist management.

🏗️ Architecture
Built using the MVC (Model-View-Controller) pattern for clean, maintainable code.

🛠️ Tech Stack
Frontend: React.js, Tailwind CSS, Redux Toolkit (RTK Query),Lucide React
Backend: Node.js, Express.js
Database: MongoDB 
Authentication: JSON Web Tokens (JWT)
Media Handling: Cloudinary API

⚙️ Environment Variables
Create a .env file in the root directory and add the following:
MONGO_URL=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_jwt_secret
NODE_ENV='developement'

📥 Installation

1. Clone the Repository
git clone <your-repository-url>
cd <project-folder>

2. Install Backend Dependencies
From the root directory:
npm install

3. Install Frontend Dependencies
cd frontend
npm install
cd ..


🏃 Running the Application
You can run both frontend and backend concurrently from the root directory using:

npm run dev

