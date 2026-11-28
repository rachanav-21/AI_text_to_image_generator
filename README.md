# AI Text-to-Image Generator

An AI-powered **Text-to-Image Generator** built using the **MERN stack**, enabling users to transform text prompts into AI-generated images and customize them using built-in filters and image-editing controls.

## Overview

The AI Text-to-Image Generator is a full-stack web application that combines **AI-powered image generation** with interactive image customization.

Users can enter a text prompt to generate an image and enhance the generated result using multiple filters and editing adjustments.

## Features

### AI Text-to-Image Generation

* Generate images from natural-language text prompts.
* AI-powered image generation through API integration.
* Interactive prompt-based image generation.
* Preview generated images within the application.

## User Authentication

* User registration and login.
* Secure authentication.
* Protected application functionality.

## Filters & Image Editing

* Customize AI-generated images using built-in filters.
* Apply multiple image adjustments.
* Supports:

  * Brightness
  * Contrast
  * Saturation
  * Blur
  * Grayscale
  * Sepia
  * Invert
  * Opacity
* Preview image modifications before finalizing the result.

## Image Customization

* Edit AI-generated images after generation.
* Apply multiple visual adjustments.
* Interactive image preview.
* User-friendly editing interface.

## Responsive Interface

* Clean and intuitive user interface.
* Responsive design for different screen sizes.
* Simple workflow from **Prompt → Generate → Customize**.

## Technology Stack

### Frontend

* React.js
* JavaScript
* HTML5
* CSS3

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* MongoDB Atlas

### AI & APIs

* AI Image Generation API
* REST APIs

### Tools

* Git
* GitHub
* VS Code
* npm

## 🏗️ Project Structure

```text
AI_text_to_image_generator/
│
├── client/
│   ├── src/
│   ├── components/
│   ├── pages/
│   └── assets/
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── config/
│
├── .gitignore
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd AI_text_to_image_generator
```

### 3. Install Dependencies

Frontend:

```bash
cd client
npm install
```

Backend:

```bash
cd ../server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the server directory:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
AI_API_KEY=your_ai_api_key
```

> **Important:** Never commit API keys, passwords, or `.env` files to GitHub.

### 5. Start the Backend

```bash
npm start
```

### 6. Start the Frontend

Open another terminal:

```bash
cd client
npm run dev
```

Open the local URL provided by Vite in your browser.

## Security

* User authentication and authorization.
* Password protection.
* Environment variables for sensitive configuration.
* API credentials excluded from source code.
* `.env` protected using `.gitignore`.

## Project Highlights

* Full-stack **MERN-based AI application**
* AI-powered **text-to-image generation**
* **8+ image filters and editing adjustments**
* User authentication
* MongoDB database integration
* REST API architecture
* Interactive image customization
* Responsive user interface
* Git and GitHub version control

## Future Enhancements

* AI image generation history
* User image gallery
* Download generated images
* Cloud image storage
* Additional AI image-generation models
* Advanced image editing
* AI-based prompt enhancement
* Social sharing functionality

## Developer

**V. Rachana**

## Technical Skills

`Java` · `Python` · `JavaScript` · `React.js` · `Node.js` · `Express.js` · `MongoDB` · `AI/ML`

##  License

This project is developed for **academic and educational purposes**.
