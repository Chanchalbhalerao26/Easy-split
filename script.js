class EasySplitApp {
    constructor() {
        this.currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
        this.users = JSON.parse(localStorage.getItem('users')) || [];
        this.groups = JSON.parse(localStorage.getItem('groups')) || [];
        this.expenses = JSON.parse(localStorage.getItem('expenses')) || [];
        this.barChart = null;
        this.pieChart = null;
        this.circleChart = null;
        this.lineChart = null;
        this.initTheme();
        this.showLoader();
        this.init();
        this.startRealTimeUpdates();
    }
    
    showLoader() {
        setTimeout(() => {
            document.getElementById('loader').classList.add('hidden');
        }, 2000);
    }
    
    initTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        this.updateThemeIcon(savedTheme);
    }
    
    updateThemeIcon(theme) {
        const icon = document.getElementById('themeIcon');
        icon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }

    init() {
        // Check if user is logged in
        if (this.currentUser) {
            this.showPage('dashboardPage');
            this.loadDashboard();
        } else {
            this.showPage('loginPage');
        }

        // Event listeners
        document.getElementById('loginForm').addEventListener('submit', (e) => this.handleLogin(e));
        document.getElementById('signupForm').addEventListener('submit', (e) => this.handleSignup(e));
        document.getElementById('expenseForm').addEventListener('submit', (e) => this.handleAddExpense(e));
        document.getElementById('createGroupForm').addEventListener('submit', (e) => this.handleCreateGroup(e));
        document.getElementById('editExpenseForm').addEventListener('submit', (e) => this.handleEditExpense(e));
        
        // Search and filter listeners
        if (document.getElementById('searchInput')) {
            document.getElementById('searchInput').addEventListener('input', () => this.filterHistory());
            document.getElementById('categoryFilter').addEventListener('change', () => this.filterHistory());
            document.getElementById('sortBy').addEventListener('change', () => this.filterHistory());
        }
    }

    showPage(pageId) {
        document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
        document.getElementById(pageId).classList.add('active');
        
        // Update navigation active states
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.onclick && link.onclick.toString().includes(pageId)) {
                link.classList.add('active');
            }
        });
        
        // Load page-specific content
        switch(pageId) {
            case 'dashboardPage':
                this.loadDashboard();
                break;
            case 'groupsPage':
                this.loadGroups();
                break;
            case 'addExpensePage':
                this.loadGroupsForExpense();
                break;
            case 'historyPage':
                this.loadHistory();
                break;
            case 'statsPage':
                this.loadStats();
                break;
        }
    }

    handleLogin(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const email = formData.get('email') || e.target.querySelector('input[type="email"]').value;
        const password = formData.get('password') || e.target.querySelector('input[type="password"]').value;
        
        const user = this.users.find(u => u.email === email && u.password === password);
        if (user) {
            this.currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
            this.showPage('dashboardPage');
        } else {
            alert('Invalid credentials');
        }
    }

    handleSignup(e) {
        e.preventDefault();
        const inputs = e.target.querySelectorAll('input');
        const name = inputs[0].value;
        const email = inputs[1].value;
        const password = inputs[2].value;
        
        if (this.users.find(u => u.email === email)) {
            alert('User already exists');
            return;
        }
        
        const user = { id: Date.now(), name, email, password };
        this.users.push(user);
        this.currentUser = user;
        
        localStorage.setItem('users', JSON.stringify(this.users));
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        this.showPage('dashboardPage');
    }

    handleCreateGroup(e) {
        e.preventDefault();
        const inputs = e.target.querySelectorAll('input');
        const name = inputs[0].value;
        const members = inputs[1].value.split(',').map(m => m.trim()).filter(m => m);
        
        if (!members.includes(this.currentUser.name)) {
            members.push(this.currentUser.name);
        }
        
        const group = {
            id: Date.now(),
            name,
            members,
            createdBy: this.currentUser.name,
            createdAt: new Date().toLocaleDateString()
        };
        
        this.groups.push(group);
        localStorage.setItem('groups', JSON.stringify(this.groups));
        
        this.closeModal();
        this.loadGroups();
        e.target.reset();
    }

    handleAddExpense(e) {
        e.preventDefault();
        const description = document.getElementById('description').value;
        const amount = parseFloat(document.getElementById('amount').value);
        const groupId = parseInt(document.getElementById('groupSelect').value);
        const category = document.getElementById('category').value;
        const paidBy = document.getElementById('paidBy').value;
        const expenseDate = document.getElementById('expenseDate').value || new Date().toISOString().split('T')[0];
        const notes = document.getElementById('notes').value;
        
        const group = this.groups.find(g => g.id === groupId);
        if (!group) return;
        
        const expense = {
            id: Date.now(),
            description,
            amount,
            category,
            groupId,
            groupName: group.name,
            paidBy,
            participants: group.members,
            addedBy: this.currentUser.name,
            date: new Date(expenseDate).toLocaleDateString(),
            notes,
            timestamp: new Date(expenseDate).getTime()
        };
        
        this.expenses.push(expense);
        localStorage.setItem('expenses', JSON.stringify(this.expenses));
        
        e.target.reset();
        this.showPage('dashboardPage');
    }

    loadDashboard() {
        const userExpenses = this.expenses.filter(e => 
            e.participants.includes(this.currentUser.name)
        );
        
        const totalExpenses = userExpenses.reduce((sum, e) => sum + e.amount, 0);
        let youOwe = 0;
        let youreOwed = 0;
        
        // Calculate balances
        const balances = this.calculateUserBalances();
        const userBalance = balances[this.currentUser.name] || 0;
        
        if (userBalance < 0) {
            youOwe = Math.abs(userBalance);
        } else {
            youreOwed = userBalance;
        }
        
        document.getElementById('totalExpenses').textContent = `₹${totalExpenses.toFixed(2)}`;
        document.getElementById('youOwe').textContent = `₹${youOwe.toFixed(2)}`;
        document.getElementById('youreOwed').textContent = `₹${youreOwed.toFixed(2)}`;
        
        // Load recent expenses
        const recentExpenses = userExpenses.slice(-5).reverse();
        document.getElementById('recentExpensesList').innerHTML = recentExpenses.map(expense => `
            <div class="expense-item">
                <div class="expense-header">
                    <span>${expense.description}</span>
                    <div class="expense-actions">
                        <span class="expense-amount">₹${expense.amount.toFixed(2)}</span>
                        <button onclick="app.editExpense(${expense.id})" class="btn-edit">✎</button>
                        <button onclick="app.removeExpense(${expense.id})" class="btn-remove">×</button>
                    </div>
                </div>
                <div class="expense-details">
                    ${expense.category || 'Other'} • ${expense.groupName} • Paid by: ${expense.paidBy} • ${expense.date}
                </div>
            </div>
        `).join('') || '<p>No expenses yet</p>';
        
        this.updateCharts();
    }

    loadGroups() {
        const userGroups = this.groups.filter(g => 
            g.members.includes(this.currentUser.name)
        );
        
        document.getElementById('groupsList').innerHTML = userGroups.map(group => `
            <div class="group-item">
                <div class="group-header">
                    <span><strong>${group.name}</strong></span>
                    <button onclick="app.removeGroup(${group.id})" class="btn-remove">×</button>
                </div>
                <div class="group-members">
                    Members: ${group.members.join(', ')}
                </div>
            </div>
        `).join('') || '<p>No groups yet. Create your first group!</p>';
    }

    loadGroupsForExpense() {
        const userGroups = this.groups.filter(g => 
            g.members.includes(this.currentUser.name)
        );
        
        const select = document.getElementById('groupSelect');
        select.innerHTML = '<option value="">Select Group</option>' + 
            userGroups.map(group => `<option value="${group.id}">${group.name}</option>`).join('');
        
        // Set default date to today
        const dateInput = document.getElementById('expenseDate');
        if (dateInput) {
            dateInput.value = new Date().toISOString().split('T')[0];
        }
    }

    loadHistory() {
        const userExpenses = this.expenses.filter(e => 
            e.participants.includes(this.currentUser.name)
        ).reverse();
        
        this.displayFilteredHistory(userExpenses);
        
        // Initialize filters if on history page
        setTimeout(() => {
            if (document.getElementById('searchInput')) {
                document.getElementById('searchInput').addEventListener('input', () => this.filterHistory());
                document.getElementById('categoryFilter').addEventListener('change', () => this.filterHistory());
                document.getElementById('sortBy').addEventListener('change', () => this.filterHistory());
            }
        }, 100);
    }

    calculateUserBalances() {
        const balances = {};
        
        this.expenses.forEach(expense => {
            const sharePerPerson = expense.amount / expense.participants.length;
            
            expense.participants.forEach(person => {
                if (!balances[person]) balances[person] = 0;
            });
            
            balances[expense.paidBy] += expense.amount;
            
            expense.participants.forEach(person => {
                balances[person] -= sharePerPerson;
            });
        });
        
        return balances;
    }

    showCreateGroup() {
        document.getElementById('createGroupModal').style.display = 'block';
    }

    closeModal() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.style.display = 'none';
        });
    }

    updateCharts() {
        if (!this.currentUser) return;
        
        const userExpenses = this.expenses.filter(e => 
            e.participants.includes(this.currentUser.name)
        );
        
        this.updateBarChart(userExpenses);
        this.updatePieChart(userExpenses);
        this.updateCircleChart(userExpenses);
        this.updateLineChart(userExpenses);
    }
    
    updateBarChart(expenses) {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
        const amounts = months.map(() => Math.floor(Math.random() * 1000) + 200);
        
        const ctx = document.getElementById('barChart').getContext('2d');
        if (this.barChart) this.barChart.destroy();
        
        this.barChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: months,
                datasets: [{
                    label: 'Monthly Expenses',
                    data: amounts,
                    backgroundColor: '#4facfe',
                    borderColor: '#00f2fe',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '₹' + value;
                            }
                        }
                    }
                }
            }
        });
    }
    
    updatePieChart(expenses) {
        const categories = {};
        expenses.forEach(expense => {
            const category = expense.category || 'Other';
            categories[category] = (categories[category] || 0) + expense.amount;
        });
        
        const ctx = document.getElementById('pieChart').getContext('2d');
        if (this.pieChart) this.pieChart.destroy();
        
        this.pieChart = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: Object.keys(categories),
                datasets: [{
                    data: Object.values(categories),
                    backgroundColor: ['#4facfe', '#00f2fe', '#ff4757', '#2ed573', '#ffa502', '#747d8c']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
    
    updateCircleChart(expenses) {
        const groups = {};
        expenses.forEach(expense => {
            const group = expense.groupName || 'Default';
            groups[group] = (groups[group] || 0) + expense.amount;
        });
        
        const ctx = document.getElementById('circleChart').getContext('2d');
        if (this.circleChart) this.circleChart.destroy();
        
        this.circleChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(groups),
                datasets: [{
                    data: Object.values(groups),
                    backgroundColor: ['#4facfe', '#00f2fe', '#ff4757', '#2ed573', '#ffa502']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
    
    updateLineChart(expenses) {
        const last7Days = [];
        const amounts = [];
        
        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            const dateStr = date.toLocaleDateString();
            last7Days.push(dateStr);
            
            const dayExpenses = expenses.filter(e => e.date === dateStr);
            const dayTotal = dayExpenses.reduce((sum, e) => sum + e.amount, 0);
            amounts.push(dayTotal);
        }
        
        const ctx = document.getElementById('lineChart').getContext('2d');
        if (this.lineChart) this.lineChart.destroy();
        
        this.lineChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: last7Days,
                datasets: [{
                    label: 'Daily Expenses',
                    data: amounts,
                    borderColor: '#4facfe',
                    backgroundColor: 'rgba(79, 172, 254, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '₹' + value;
                            }
                        }
                    }
                }
            }
        });
    }
    
    startRealTimeUpdates() {
        // Simulate real-time updates every 30 seconds
        setInterval(() => {
            if (this.currentUser && document.getElementById('dashboardPage').classList.contains('active')) {
                this.loadDashboard();
            }
        }, 30000);
        
        // Listen for storage changes from other tabs
        window.addEventListener('storage', (e) => {
            if (e.key === 'expenses' && this.currentUser) {
                this.expenses = JSON.parse(e.newValue || '[]');
                if (document.getElementById('dashboardPage').classList.contains('active')) {
                    this.loadDashboard();
                }
            }
        });
    }
    
    removeExpense(expenseId) {
        if (confirm('Are you sure you want to remove this expense?')) {
            this.expenses = this.expenses.filter(e => e.id !== expenseId);
            localStorage.setItem('expenses', JSON.stringify(this.expenses));
            this.refreshCurrentPage();
        }
    }
    
    removeGroup(groupId) {
        if (confirm('Are you sure you want to remove this group? All expenses in this group will also be deleted.')) {
            // Remove the group
            this.groups = this.groups.filter(g => g.id !== groupId);
            
            // Remove all expenses associated with this group
            this.expenses = this.expenses.filter(e => e.groupId !== groupId);
            
            // Save to localStorage
            localStorage.setItem('groups', JSON.stringify(this.groups));
            localStorage.setItem('expenses', JSON.stringify(this.expenses));
            
            // Refresh the groups page
            this.loadGroups();
        }
    }
    
    editExpense(expenseId) {
        const expense = this.expenses.find(e => e.id === expenseId);
        if (!expense) return;
        
        document.getElementById('editDescription').value = expense.description;
        document.getElementById('editAmount').value = expense.amount;
        document.getElementById('editCategory').value = expense.category;
        document.getElementById('editNotes').value = expense.notes || '';
        
        document.getElementById('editExpenseForm').dataset.expenseId = expenseId;
        document.getElementById('editExpenseModal').style.display = 'block';
    }
    
    handleEditExpense(e) {
        e.preventDefault();
        const expenseId = parseInt(e.target.dataset.expenseId);
        const expenseIndex = this.expenses.findIndex(e => e.id === expenseId);
        
        if (expenseIndex === -1) return;
        
        this.expenses[expenseIndex].description = document.getElementById('editDescription').value;
        this.expenses[expenseIndex].amount = parseFloat(document.getElementById('editAmount').value);
        this.expenses[expenseIndex].category = document.getElementById('editCategory').value;
        this.expenses[expenseIndex].notes = document.getElementById('editNotes').value;
        
        localStorage.setItem('expenses', JSON.stringify(this.expenses));
        this.closeModal();
        this.refreshCurrentPage();
    }
    
    filterHistory() {
        const search = document.getElementById('searchInput').value.toLowerCase();
        const categoryFilter = document.getElementById('categoryFilter').value;
        const sortBy = document.getElementById('sortBy').value;
        
        let filtered = this.expenses.filter(e => 
            e.participants.includes(this.currentUser.name) &&
            e.description.toLowerCase().includes(search) &&
            (categoryFilter === '' || e.category === categoryFilter)
        );
        
        // Sort expenses
        filtered.sort((a, b) => {
            switch(sortBy) {
                case 'amount': return b.amount - a.amount;
                case 'category': return a.category.localeCompare(b.category);
                default: return b.timestamp - a.timestamp;
            }
        });
        
        this.displayFilteredHistory(filtered);
    }
    
    displayFilteredHistory(expenses) {
        document.getElementById('historyList').innerHTML = expenses.map(expense => `
            <div class="expense-item">
                <div class="expense-header">
                    <span>${expense.description}</span>
                    <div class="expense-actions">
                        <span class="expense-amount">₹${expense.amount.toFixed(2)}</span>
                        <button onclick="app.editExpense(${expense.id})" class="btn-edit">✎</button>
                        <button onclick="app.removeExpense(${expense.id})" class="btn-remove">×</button>
                    </div>
                </div>
                <div class="expense-details">
                    ${expense.category || 'Other'} • ${expense.groupName} • ${expense.paidBy} • ${expense.date}
                    ${expense.notes ? '<br><em>' + expense.notes + '</em>' : ''}
                </div>
            </div>
        `).join('') || '<p>No expenses found</p>';
    }
    
    loadStats() {
        const userExpenses = this.expenses.filter(e => 
            e.participants.includes(this.currentUser.name)
        );
        
        const thisMonth = new Date().getMonth();
        const monthlyExpenses = userExpenses.filter(e => 
            new Date(e.timestamp).getMonth() === thisMonth
        );
        const monthlyTotal = monthlyExpenses.reduce((sum, e) => sum + e.amount, 0);
        
        const dailyAverage = monthlyTotal / new Date().getDate();
        
        const categories = {};
        userExpenses.forEach(e => {
            categories[e.category] = (categories[e.category] || 0) + e.amount;
        });
        const topCategory = Object.keys(categories).reduce((a, b) => 
            categories[a] > categories[b] ? a : b, 'None'
        );
        
        document.getElementById('monthlyTotal').textContent = `₹${monthlyTotal.toFixed(2)}`;
        document.getElementById('dailyAverage').textContent = `₹${dailyAverage.toFixed(2)}`;
        document.getElementById('topCategory').textContent = topCategory;
        document.getElementById('totalGroups').textContent = this.groups.filter(g => 
            g.members.includes(this.currentUser.name)
        ).length;
    }
    
    exportToCSV() {
        const userExpenses = this.expenses.filter(e => 
            e.participants.includes(this.currentUser.name)
        );
        
        const csv = [
            ['Date', 'Description', 'Amount', 'Category', 'Group', 'Paid By', 'Notes'],
            ...userExpenses.map(e => [
                e.date, e.description, e.amount, e.category, e.groupName, e.paidBy, e.notes || ''
            ])
        ].map(row => row.join(',')).join('\n');
        
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'expenses.csv';
        a.click();
        URL.revokeObjectURL(url);
    }
    
    refreshCurrentPage() {
        const currentPage = document.querySelector('.page.active').id;
        switch(currentPage) {
            case 'dashboardPage': this.loadDashboard(); break;
            case 'historyPage': this.loadHistory(); break;
            case 'statsPage': this.loadStats(); break;
        }
    }
    
    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        this.showPage('loginPage');
    }
}

// Global functions for HTML onclick events
function showPage(pageId) {
    app.showPage(pageId);
}

function showCreateGroup() {
    app.showCreateGroup();
}

function closeModal() {
    app.closeModal();
}

function logout() {
    app.logout();
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update all theme icons
    const icons = ['themeIcon', 'themeIcon2', 'themeIcon3', 'themeIcon4', 'themeIcon5'];
    icons.forEach(id => {
        const icon = document.getElementById(id);
        if (icon) {
            icon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
        }
    });
}

// Initialize app
const app = new EasySplitApp();