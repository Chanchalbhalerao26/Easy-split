# Easy Split - Sequence Diagram

## 🔐 User Login Sequence

```
User → LoginPage → EasySplitApp → LocalStorage
 |        |           |              |
 |------->|           |              |  1. Enter credentials
 |        |---------->|              |  2. handleLogin()
 |        |           |------------->|  3. Check users array
 |        |           |<-------------|  4. Return user data
 |        |<----------|              |  5. Validation result
 |<-------|           |              |  6. Show dashboard/error
 |        |           |------------->|  7. Save currentUser
```

## 👥 Create Group Sequence

```
User → GroupsPage → EasySplitApp → LocalStorage → UI
 |        |           |              |           |
 |------->|           |              |           |  1. Click "Create Group"
 |        |---------->|              |           |  2. showCreateGroup()
 |<-------|           |              |           |  3. Show modal
 |------->|           |              |           |  4. Fill form & submit
 |        |---------->|              |           |  5. handleCreateGroup()
 |        |           |------------->|           |  6. Save new group
 |        |           |<-------------|           |  7. Confirm save
 |        |           |------------------------->|  8. Update groups list
 |<-------|           |              |           |  9. Show updated UI
```

## 💰 Add Expense Sequence

```
User → AddExpensePage → EasySplitApp → LocalStorage → Dashboard
 |         |              |              |            |
 |-------->|              |              |            |  1. Navigate to add expense
 |         |------------->|              |            |  2. loadGroupsForExpense()
 |         |<-------------|              |            |  3. Show groups dropdown
 |-------->|              |              |            |  4. Fill expense form
 |         |------------->|              |            |  5. handleAddExpense()
 |         |              |------------->|            |  6. Save expense
 |         |              |<-------------|            |  7. Confirm save
 |         |              |-------------------------->|  8. Navigate to dashboard
 |         |              |              |<-----------|  9. Load updated data
 |<--------|              |              |            | 10. Show updated dashboard
```

## 📊 Dashboard Load Sequence

```
User → Dashboard → EasySplitApp → LocalStorage → Charts
 |        |           |              |            |
 |------->|           |              |            |  1. Navigate to dashboard
 |        |---------->|              |            |  2. loadDashboard()
 |        |           |------------->|            |  3. Get user expenses
 |        |           |<-------------|            |  4. Return expense data
 |        |           |-------------------------->|  5. updateCharts()
 |        |           |<---------------------------|  6. Charts rendered
 |<-------|           |              |            |  7. Show complete dashboard
```

## 🔍 Search & Filter Sequence

```
User → HistoryPage → EasySplitApp → LocalStorage → FilteredResults
 |        |            |              |               |
 |------->|            |              |               |  1. Navigate to history
 |        |----------->|              |               |  2. loadHistory()
 |        |            |------------->|               |  3. Get all expenses
 |        |            |<-------------|               |  4. Return expense data
 |        |<-----------|              |               |  5. Display all expenses
 |------->|            |              |               |  6. Enter search term
 |        |----------->|              |               |  7. filterHistory()
 |        |            |------------------------------>|  8. Apply filters
 |        |            |<------------------------------|  9. Return filtered data
 |<-------|            |              |               | 10. Show filtered results
```

## 🗑️ Delete Expense Sequence

```
User → ExpenseItem → EasySplitApp → LocalStorage → UI
 |        |            |              |           |
 |------->|            |              |           |  1. Click delete button
 |        |----------->|              |           |  2. removeExpense()
 |<-------|            |              |           |  3. Show confirmation
 |------->|            |              |           |  4. Confirm deletion
 |        |----------->|              |           |  5. Process deletion
 |        |            |------------->|           |  6. Remove from storage
 |        |            |<-------------|           |  7. Confirm removal
 |        |            |------------------------->|  8. Update UI
 |<-------|            |              |           |  9. Show updated list
```

## 📈 Export CSV Sequence

```
User → StatsPage → EasySplitApp → LocalStorage → Browser
 |        |           |              |            |
 |------->|           |              |            |  1. Click "Export CSV"
 |        |---------->|              |            |  2. exportToCSV()
 |        |           |------------->|            |  3. Get user expenses
 |        |           |<-------------|            |  4. Return expense data
 |        |           |-------------------------->|  5. Generate & download CSV
 |<-------|           |              |            |  6. File downloaded
```

## 🎨 Theme Toggle Sequence

```
User → ThemeToggle → EasySplitApp → LocalStorage → CSS
 |        |            |              |            |
 |------->|            |              |            |  1. Click theme toggle
 |        |----------->|              |            |  2. toggleTheme()
 |        |            |------------->|            |  3. Save theme preference
 |        |            |<-------------|            |  4. Confirm save
 |        |            |-------------------------->|  5. Update CSS variables
 |<-------|            |              |            |  6. Theme applied
```

## 🔄 Real-time Update Sequence

```
Tab1 → LocalStorage → StorageEvent → Tab2 → EasySplitApp
 |         |             |            |        |
 |-------->|             |            |        |  1. Add expense in Tab1
 |         |------------>|            |        |  2. Storage change event
 |         |             |----------->|        |  3. Event detected in Tab2
 |         |             |            |------->|  4. Handle storage change
 |         |             |            |<-------|  5. Reload expense data
 |         |             |            |        |  6. Update Tab2 UI
```

## 📱 Page Navigation Sequence

```
User → NavBar → EasySplitApp → TargetPage → LocalStorage
 |       |         |             |            |
 |------>|         |             |            |  1. Click nav link
 |       |-------->|             |            |  2. showPage()
 |       |         |------------>|            |  3. Load target page
 |       |         |             |----------->|  4. Get page data
 |       |         |             |<-----------|  5. Return data
 |<------|         |             |            |  6. Display page content
```