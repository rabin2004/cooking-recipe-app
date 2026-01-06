# Cooking Recipe App

A modern recipe recommendation web application built with Node.js and Express.

## Features

- Recipe recommendations based on cuisine, diet, meal type, spice level, and time preferences
- Multi-language support (English, Chinese, Hindi, Spanish, French)
- User authentication and account management
- Recipe detail pages with ingredients and step-by-step instructions
- Contact page with company information
- Feedback submission system
- Responsive design with modern UI

## Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Data**: Local recipe database (JSON)
- **Styling**: Modern CSS with responsive design
- **Internationalization**: Custom i18n implementation

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cooking-recipe-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

## API Endpoints

### Recipe Search
- **POST** `/api/recipes` - Get recipe recommendations based on preferences

### Recipe Details
- **GET** `/api/recipe/:id` - Get detailed information for a specific recipe

### User Management
- **POST** `/api/visitors/register` - Register a new visitor
- **GET** `/api/visitors` - Get visitor count

### Feedback
- **POST** `/api/feedback` - Submit user feedback

### Health Check
- **GET** `/api/health` - Check API health status

## Project Structure

```
cooking-recipe-app/
├── public/                 # Static files (HTML, CSS, JS)
│   ├── account.html       # User account page
│   ├── feedback.html      # Feedback form
│   ├── index.html         # Main application page
│   ├── login.html         # User login
│   ├── recipe.html        # Recipe detail page
│   ├── steps.html         # Recipe steps page
│   ├── signup.html        # User registration
│   ├── contact.html       # Contact information
│   ├── app.js            # Main frontend logic
│   ├── i18n.js           # Internationalization
│   └── styles.css        # Global styles
├── src/
│   └── recipes.js        # Recipe data and matching logic
├── server.js             # Express server and API endpoints
├── package.json          # Dependencies and scripts
└── README.md            # This file
```

## Configuration

The application uses environment variables for configuration. Create a `.env` file in the root directory:

```env
PORT=3000
COMPANY_FEEDBACK_EMAIL=feedback@company.example
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

For support or questions, please use the feedback form in the application or contact us at feedback@company.example.
