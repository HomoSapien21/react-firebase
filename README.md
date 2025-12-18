# React Firebase Authentication

A specialized MERN-stack ready React application featuring Firebase Authentication with a premium, modern user interface.

## Features

- **Secure Authentication**: Integration with Firebase Auth for reliable user management.
- **Modern UI**: Custom glassmorphism design with responsive gradients and animations.
- **Environment Security**: API keys secured via environment variables.

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd react-firebase
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add your Firebase configuration keys:
   ```env
   REACT_APP_FIREBASE_API_KEY=your_api_key
   REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
   REACT_APP_FIREBASE_PROJECT_ID=your_project_id
   REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   REACT_APP_FIREBASE_APP_ID=your_app_id
   REACT_APP_FIREBASE_MEASUREMENT_ID=your_measurement_id
   ```

4. Start the development server:
   ```bash
   npm start
   ```

## Usage

- **Sign Up**: Create a new account using your email and password.
- **Login**: Access your account.
- **Logout**: Securely sign out of your session.

## Technologies Used

- React 18
- Firebase Authentication
- CSS3 (Variables, Flexbox, Animations)

## License

This project is licensed under the MIT License.
