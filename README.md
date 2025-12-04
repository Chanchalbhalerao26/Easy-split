# Easy Split - Expense Manager 💰

A modern, responsive web application for splitting expenses among friends and groups. Built with vanilla HTML, CSS, and JavaScript.

## ✨ Features

### 🔐 Authentication
- User registration and login
- Secure local storage
- Session persistence

### 👥 Group Management
- Create expense groups
- Add multiple members
- Remove groups with confirmation

### 💸 Expense Tracking
- Add expenses with categories
- **Detailed Split Management** - Custom split amounts per member
- Equal or custom split options
- View split breakdown for each expense
- Edit existing expenses
- Remove expenses
- Date picker for custom dates
- Notes field for additional details

### 📊 Analytics & Visualization
- Interactive charts (Bar, Pie, Doughnut, Line)
- Monthly spending statistics
- Category breakdown
- Daily averages
- Real-time updates

### 🔍 Advanced Features
- Search expenses by description
- Filter by category
- Sort by date, amount, or category
- Export data to CSV
- Dark/Light theme toggle

### 📱 Modern UI/UX
- Responsive design
- Clean, intuitive interface
- Loading animations
- Smooth transitions
- Mobile-friendly

## 🚀 Getting Started

### Prerequisites
- Modern web browser
- No server required (runs locally)

### Installation
1. Clone the repository:
```bash
git clone https://github.com/yourusername/easy-split.git
```

2. Navigate to the project directory:
```bash
cd easy-split
```

3. Open `index.html` in your web browser

## 📁 Project Structure
```
easy-split/
├── index.html          # Main HTML file
├── style.css           # Stylesheet
├── script.js           # JavaScript functionality
├── logo.svg            # App logo
├── loader.svg          # Loading animation
└── README.md           # This file
```

## 🎯 How to Use

### 1. **Sign Up/Login**
- Create a new account or login with existing credentials
- All data is stored locally in your browser

### 2. **Create Groups**
- Navigate to Groups page
- Click "Create Group"
- Add group name and member names (comma-separated)

### 3. **Add Expenses**
- Click "Add Expense" from dashboard
- Fill in expense details:
  - Description
  - Amount (in ₹)
  - Date
  - Category
  - Who paid
  - Optional notes
- **Click "Split Details"** to customize how the expense is split:
  - Choose equal split (default)
  - Or set custom amounts for each member
  - Real-time validation ensures amounts match total

### 4. **Track & Analyze**
- View dashboard for overview
- **View detailed split breakdown** for each expense
- Check Statistics page for detailed analytics
- Use History page to search and filter expenses
- Export data as CSV with individual share amounts

### 5. **Manage Data**
- Edit expenses using the pencil icon
- Remove expenses or groups using the × button
- Toggle between light and dark themes

## 🛠️ Technologies Used

- **HTML5** - Structure and markup
- **CSS3** - Styling and animations
- **JavaScript (ES6+)** - Functionality and logic
- **Chart.js** - Data visualization
- **LocalStorage** - Data persistence

## 💡 Key Features Explained

### Split Details Management
- **Equal Split**: Automatically divides expenses equally among all group members
- **Custom Split**: Set specific amounts for each member
- **Real-time Validation**: Ensures split amounts match the total expense
- **Visual Breakdown**: View exactly how much each person owes for any expense
- **Balance Calculation**: Accurate tracking of who owes what based on actual split amounts

### Currency Support
- Uses Indian Rupee (₹) symbol
- Formatted number display
- Proper decimal handling

### Data Management
- All data stored locally
- No server required
- Cross-tab synchronization
- Automatic backups via localStorage

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interface
- Optimized for all screen sizes

## 🎨 Customization

### Themes
- Built-in dark/light theme toggle
- CSS custom properties for easy customization
- Smooth theme transitions

### Categories
Predefined expense categories with icons:
- 🍕 Food
- 🚗 Transport
- 🎬 Entertainment
- 🛍️ Shopping
- 💡 Bills
- 📦 Other

## 📊 Charts & Analytics

### Dashboard Charts
1. **Bar Chart** - Monthly expense trends
2. **Pie Chart** - Category breakdown
3. **Doughnut Chart** - Group expenses
4. **Line Chart** - Weekly trends

### Statistics
- Monthly total spending
- Daily average expenses
- Top spending category
- Total number of groups
- Individual share amounts in CSV exports

## 🔒 Privacy & Security

- **Local Storage Only** - No data sent to external servers
- **Client-Side Processing** - All calculations and split details done locally
- **No Tracking** - No analytics or tracking scripts
- **Secure** - Data stays on your device
- **Detailed Records** - Complete split history maintained locally

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Chart.js for beautiful data visualizations
- Modern CSS techniques for responsive design
- LocalStorage API for data persistence

## 📞 Support

If you encounter any issues or have questions:
1. Check the [Issues](https://github.com/yourusername/easy-split/issues) page
2. Create a new issue if needed
3. Provide detailed information about the problem

---

**Made with ❤️ for easy expense management**