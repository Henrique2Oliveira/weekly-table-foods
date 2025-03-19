
# Weekly Table Foods

This project is a web application designed to display and manage a weekly food table, including breakfast, lunch, and dinner options. It uses Next.js for the frontend, Tailwind CSS for styling, MongoDB for storing food data, ShadCN UI for modern components, and Motion for smooth animations.

## Features

- **Dynamic Weekly Table**: Displays a weekly table with breakfast, lunch, and dinner options.
- **MongoDB Integration**: Food data is stored and managed in MongoDB for easy updates and retrieval.
- **Responsive Design**: Built with Tailwind CSS, ensuring the app looks great on all devices.
- **Interactive UI**: Using ShadCN UI components for a modern, clean look.
- **Smooth Animations**: Powered by Motion for fluid transitions and effects.
  
## Tech Stack

- **Next.js**: React-based framework for building the application.
- **Tailwind CSS**: Utility-first CSS framework for quick and customizable styling.
- **MongoDB**: NoSQL database for storing food data.
- **ShadCN UI**: A set of UI components for building clean and modern interfaces.
- **Motion**: A library for adding animations to the UI.

## Getting Started

### Prerequisites

- Node.js (v15 or higher)
- MongoDB (local or cloud instance)
  
### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/yourusername/weekly-table-foods.git
   ```

2. Install dependencies:

   ```bash
   cd weekly-table-foods
   npm install
   ```

3. Set up your MongoDB database:
   - Create a `.env.local` file in the root of the project.
   - Add your MongoDB connection string:

     ```env
     MONGODB_URI=your-mongodb-uri
     ```

4. Run the development server:

   ```bash
   npm run dev
   ```

   Open your browser and go to [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

- `src/app`: Contains the main pages of the app.
- `index.js`: Displays the weekly table of foods.
- `components/`: Reusable components such as tables, food cards, etc.
- `styles/`: Contains custom Tailwind CSS configurations and global styles.
- `lib/`: Contains conection function for MongoDB connection handling.
- `utils/`: Contains utility functions like MongoDB and types.

## Contributing

1. Fork the repository.
2. Create a new branch (`git checkout -b feature-branch`).
3. Commit your changes (`git commit -m 'Add new feature'`).
4. Push to the branch (`git push origin feature-branch`).
5. Open a pull request.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgements

- Tailwind CSS: [https://tailwindcss.com/](https://tailwindcss.com/)
- Next.js: [https://nextjs.org/](https://nextjs.org/)
- ShadCN UI: [https://shadcn.dev/](https://shadcn.dev/)
- MongoDB: [https://www.mongodb.com/](https://www.mongodb.com/)
- Motion: [https://motion.dev/](https://motion.dev/)
