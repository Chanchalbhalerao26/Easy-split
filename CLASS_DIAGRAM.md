# Easy Split - Class Diagram

## 📊 Main Classes

### **EasySplitApp**
```
EasySplitApp
├── Properties:
│   ├── currentUser: User
│   ├── users: User[]
│   ├── groups: Group[]
│   ├── expenses: Expense[]
│   └── charts: Chart[]
├── Methods:
│   ├── init()
│   ├── showPage(pageId)
│   ├── handleLogin(event)
│   ├── handleSignup(event)
│   ├── loadDashboard()
│   ├── updateCharts()
│   └── logout()
```

### **User**
```
User
├── Properties:
│   ├── id: number
│   ├── name: string
│   ├── email: string
│   └── password: string
├── Methods:
│   ├── login()
│   └── signup()
```

### **Group**
```
Group
├── Properties:
│   ├── id: number
│   ├── name: string
│   ├── members: string[]
│   ├── createdBy: string
│   └── createdAt: string
├── Methods:
│   ├── addMember()
│   ├── removeMember()
│   └── delete()
```

### **Expense**
```
Expense
├── Properties:
│   ├── id: number
│   ├── description: string
│   ├── amount: number
│   ├── category: string
│   ├── groupId: number
│   ├── paidBy: string
│   ├── participants: string[]
│   ├── date: string
│   ├── notes: string
│   └── timestamp: number
├── Methods:
│   ├── calculateSplit()
│   ├── edit()
│   └── delete()
```

## 🔗 Relationships

```
EasySplitApp
    ├── 1:1 → currentUser (User)
    ├── 1:* → users (User[])
    ├── 1:* → groups (Group[])
    └── 1:* → expenses (Expense[])

User
    ├── 1:* → groups (member of)
    └── 1:* → expenses (participant in)

Group
    ├── *:* → users (members)
    └── 1:* → expenses

Expense
    ├── *:1 → group
    ├── *:1 → paidBy (User)
    └── *:* → participants (Users)
```

## 💾 Data Storage

### **LocalStorage Structure**
```
localStorage
├── currentUser: User
├── users: User[]
├── groups: Group[]
├── expenses: Expense[]
└── theme: string
```

## 🎯 Key Methods

### **Expense Management**
- `addExpense()` - Create new expense
- `editExpense()` - Modify existing expense
- `removeExpense()` - Delete expense
- `calculateSplit()` - Auto-split calculation

### **Group Management**
- `createGroup()` - New group creation
- `removeGroup()` - Delete group and expenses
- `loadGroups()` - Display user groups

### **Analytics**
- `updateCharts()` - Refresh all charts
- `loadStats()` - Calculate statistics
- `exportToCSV()` - Data export

## 🔄 Data Flow

```
User Input → Form Handler → Data Processing → LocalStorage → UI Update
```

1. **Input** - User enters data
2. **Process** - Validate and calculate
3. **Store** - Save to localStorage
4. **Display** - Update UI components