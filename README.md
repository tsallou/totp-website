# TOTP Web Display

A beautiful web application that generates and displays Time-based One-Time Password (TOTP) codes with an animated interface.

## 🎯 Purpose

This application serves as a web-based TOTP generator and display. It takes a secret key from environment variables and generates TOTP codes that are displayed in a visually appealing animated interface. Perfect for displaying TOTP codes on a dedicated screen or kiosk.

## ✨ Features

- **TOTP Generation**: Generates time-based one-time passwords using the `otplib` library
- **Beautiful Animation**: Displays the 6-digit TOTP code with smooth CSS animations
- **Real-time Updates**: Each page refresh generates a new TOTP code
- **Docker Support**: Containerized application for easy deployment
- **Environment Configuration**: Uses environment variables for secure secret key management

## 🛠️ Technology Stack

- **Backend**: Node.js with Express.js
- **Frontend**: EJS templating with custom CSS animations
- **TOTP Library**: `otplib` for RFC 6238 compliant TOTP generation
- **Containerization**: Docker
- **Styling**: Custom CSS with Google Fonts (Noto Sans)

## 📋 Prerequisites

- Node.js (version 14 or higher)
- npm or yarn
- Docker (optional, for containerized deployment)

## 🚀 Installation & Setup

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd totp-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```bash
   OTP=your_secret_key_here
   ```
   
   **Important**: Replace `your_secret_key_here` with your actual TOTP secret key (base32 encoded).

4. **Start the application**
   ```bash
   npm start
   ```

5. **Access the application**
   Open your browser and navigate to `http://localhost:3000`

### Docker Deployment

1. **Build the Docker image**
   ```bash
   docker build -t totp-website .
   ```

2. **Run the container**
   ```bash
   docker run -p 3000:3000 -e OTP=your_secret_key_here totp-website
   ```

3. **Access the application**
   Open your browser and navigate to `http://localhost:3000`

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `OTP` | The secret key for TOTP generation (base32 encoded) | Yes | `JBSWY3DPEHPK3PXP` |

### Port Configuration

The application runs on port 3000 by default. To change the port, modify the `app.listen()` call in `app.js`.

## 🎨 Interface

The application features a minimalist, animated interface that displays:
- **6-digit TOTP code** with individual digit animations
- **Colorful background animations** that cycle through different colors
- **Responsive design** that works on various screen sizes
- **Smooth transitions** and visual effects

## 🧪 Testing & Code Quality

### Available Scripts

```bash
# Development
npm start              # Start the application
npm run dev            # Start with nodemon (auto-restart)

# Testing
npm test               # Run all tests
npm run test:watch     # Run tests in watch mode
npm run test:coverage  # Run tests with coverage report

# Code Quality
npm run lint           # Check code style
npm run lint:fix       # Fix code style issues automatically
```

### Test Coverage

The application includes comprehensive tests covering:
- **Configuration validation**
- **TOTP generation functionality**
- **Express app setup and routes**
- **Error handling scenarios**
- **Static file serving**

Current test coverage: **62%** with 12 passing tests.

### Code Quality Standards

- **ESLint** with Standard configuration
- **Consistent code style** (2-space indentation, single quotes, semicolons)
- **Node.js best practices**
- **Error handling** and validation

## 🔄 CI/CD Pipeline

### GitHub Actions Workflow

The project includes a simple GitHub Actions workflow for automated testing and Docker build verification:

#### **CI Workflow** (`.github/workflows/ci.yml`)
- **Triggers**: Push to main/master/develop, Pull requests
- **Node.js version**: 18.x (matches Dockerfile)
- **Actions**:
  - Install dependencies
  - Run linting checks
  - Execute test suite
  - Generate coverage reports
  - Build and test Docker image
  - Verify application functionality in container

### Workflow Status

The workflow runs automatically on:
- ✅ **Push to main/master/develop branches**
- ✅ **Pull requests to main/master**

### Badge Status

Add this badge to your README:

```markdown
![CI](https://github.com/tsallou/totp-website/workflows/CI/badge.svg)
```

## 🔒 Security Considerations

- **Secret Key**: Store your TOTP secret key securely in environment variables
- **Network Access**: Consider restricting network access to the application if deployed publicly
- **HTTPS**: Use HTTPS in production environments
- **Environment Variables**: Never commit `.env` files to version control

## 📁 Project Structure

```
totp-website/
├── app.js              # Main application file
├── package.json        # Node.js dependencies and scripts
├── .eslintrc.json      # ESLint configuration
├── Dockerfile          # Docker configuration
├── .env                # Environment variables (create this)
├── .github/
│   └── workflows/      # GitHub Actions workflows
│       └── ci.yml      # CI workflow
├── tests/
│   └── app.test.js     # Test suite
├── public/
│   └── style.css       # Custom CSS animations
└── views/
    └── index.ejs       # EJS template for the web interface
```

## 🚀 Deployment Options

### Local Development
- Perfect for testing and development
- Easy to modify and debug

### Docker Container
- Consistent deployment across environments
- Easy to scale and manage

### Cloud Deployment
- Can be deployed to various cloud platforms (AWS, Google Cloud, Azure)
- Supports container orchestration (Kubernetes, Docker Swarm)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the WTFPL License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Théo Sallou** - [theo.sallou@etu.univ-nantes.fr](mailto:theo.sallou@etu.univ-nantes.fr)

## 🆘 Troubleshooting

### Common Issues

1. **TOTP not generating**: Check that the `OTP` environment variable is set correctly
2. **Port already in use**: Change the port in `app.js` or stop the process using port 3000
3. **Docker build fails**: Ensure Docker is running and you have sufficient permissions

### Getting Help

If you encounter any issues, please:
1. Check the console output for error messages
2. Verify your environment variables are set correctly
3. Ensure all dependencies are installed properly

---

**Note**: This application is designed for displaying TOTP codes and should be used in secure environments. The TOTP codes are generated server-side and displayed in the browser.

