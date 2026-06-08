# PopX 🚀

PopX is a modern, mobile-first responsive React application focusing on a pixel-perfect authentication and account management design system. It features a seamless user onboarding flow with full form validation, dynamic state management, and an interactive profile settings page with image upload capabilities.

## 🌟 Features

- **Pixel-Perfect Design**: Implemented strictly to high-fidelity design specifications, featuring custom color palettes (Primary Purple `#6C25FF`), typography (`Rubik` font family), and perfectly spaced components (`375px` mobile-first viewport constraint).
- **Custom UI Components**: Built from scratch using Vanilla CSS to ensure maximum flexibility. Includes modular `Button`, `Input` (with floating labels and error states), and `Radio` components.
- **Form Validation**: Real-time required field validation for both Sign In and Account Creation forms, including error message rendering and focus state styling.
- **Dynamic Routing & State Management**: Utilizes `react-router-dom` for smooth transitions between screens. User data (Name and Email) is securely passed along routes to instantly populate the Account Settings page.
- **Interactive Avatar Upload**: The Account Settings page features a dynamic file upload system using JavaScript's `FileReader` API, allowing users to upload and instantly preview their profile picture.

## 🛠️ Tech Stack

- **Framework**: [React.js](https://reactjs.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Routing**: [React Router v6](https://reactrouter.com/)
- **Styling**: Vanilla CSS (CSS3 Variables & Flexbox)
- **Deployment Ready**: Fully optimized for deployment on platforms like Vercel or Netlify.

## 📱 Screens Included

1. **Welcome/Landing Page**: Entry point with dual Call-To-Action buttons.
2. **Sign In Page**: Clean login form with validation.
3. **Account Creation**: Comprehensive registration form including a custom styled agency selection radio group.
4. **Account Settings**: Dynamic profile dashboard displaying the user's avatar, verification badge, and bio.

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

You need to have Node.js and npm installed on your machine.
- [Node.js](https://nodejs.org/)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Arunbhadouria/popX.git
   ```

2. Navigate into the project directory:
   ```bash
   cd PopX
   ```

3. Install NPM packages:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to the provided localhost URL (typically `http://localhost:5173/`).

## 👨‍💻 Author

**Arun Bhadouria**
- GitHub: [@Arunbhadouria](https://github.com/Arunbhadouria)

---
*This project was built as an assignment to demonstrate frontend React and CSS styling proficiencies.*
