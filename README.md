# 📅 Event To-Do List - Modern Task & Event Manager

A beautiful, responsive to-do list application built with React, TypeScript, and Tailwind CSS. Features a modern glassmorphism design with smooth animations and comprehensive task management capabilities.

## ✨ Features

### 🎨 **Modern UI/UX**
- Clean, minimal glassmorphism design
- Smooth animations and micro-interactions
- Purple-to-blue gradient theme
- Fully responsive (mobile & desktop)
- Dark/Light mode toggle

### 📋 **Task Management**
- Add tasks with title, description, date, and time
- Edit existing tasks inline
- Delete tasks with confirmation
- Mark tasks as completed with visual feedback
- Priority levels (High, Medium, Low) with color coding
- Automatic sorting by date/time and priority

### 🔍 **Search & Filter**
- Real-time search across title, description, and date
- Filter by status: All, Pending, Completed
- Overdue task detection with visual indicators

### 💾 **Data Persistence**
- Local storage support - data persists after refresh
- Automatic saving of all changes
- No data loss on browser close/reload

### 🎯 **Smart Features**
- Today's date as minimum date selection
- Visual status indicators for completed/overdue tasks
- Toast notifications for user feedback
- Glassmorphism cards with hover effects

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <YOUR_GIT_URL>
   cd <YOUR_PROJECT_NAME>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:8080`

## 🛠️ Built With

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Shadcn/ui** - Beautiful, accessible components
- **Lucide React** - Modern icon library
- **React Hook Form** - Efficient form handling
- **Local Storage** - Data persistence

## 📱 Usage

1. **Add a Task**: Click "Add New Task" and fill in the details
2. **Search**: Use the search bar to find specific tasks
3. **Filter**: Switch between All, Pending, and Completed tasks
4. **Edit**: Click the edit icon on any task card
5. **Complete**: Click the checkmark to mark tasks as done
6. **Delete**: Click the trash icon to remove tasks
7. **Theme**: Toggle between light and dark modes

## 🎨 Design System

The app uses a comprehensive design system with:
- **Colors**: HSL-based semantic tokens
- **Gradients**: Purple-to-blue brand gradients
- **Glassmorphism**: Backdrop blur effects
- **Animations**: Smooth transitions and hover states
- **Typography**: Clean, hierarchical text styling

## 🌐 Deployment

### Deploy to Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Deploy automatically on every push
3. Custom domain support available

### Deploy to Netlify
1. Connect repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Project Structure
```
src/
├── components/          # React components
│   ├── ui/             # Shadcn UI components
│   ├── Header.tsx      # App header with branding
│   ├── ThemeToggle.tsx # Dark/light mode toggle
│   ├── SearchAndFilter.tsx # Search and filter controls
│   ├── AddTodoForm.tsx # Task creation form
│   ├── TodoCard.tsx    # Individual task card
│   └── TodoList.tsx    # Task list container
├── context/            # React context
│   └── TodoContext.tsx # Global state management
├── hooks/              # Custom hooks
├── lib/                # Utility functions
├── pages/              # Page components
└── styles/             # Global styles
```

## 🚧 Future Enhancements

- [ ] Calendar view for tasks
- [ ] Export to PDF/CSV
- [ ] Push notifications
- [ ] Drag & drop reordering
- [ ] Task categories/tags
- [ ] Recurring tasks
- [ ] Cloud synchronization
- [ ] Multi-user support

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

Built with ❤️ using modern web technologies
