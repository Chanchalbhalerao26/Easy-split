# Easy Split - Flowchart Diagram

## 🔄 Main Application Flow

```
START
  ↓
[Check LocalStorage]
  ↓
User Logged In? ──No──→ [Login Page] ──→ [Signup Page]
  ↓ Yes                      ↓               ↓
[Dashboard]                [Validate]     [Create Account]
  ↓                          ↓               ↓
[Navigation Menu]          Success? ──No──→ [Error Message]
  ↓                          ↓ Yes           ↓
┌─────────────────────────────┼───────────────┘
│                             ↓
│                        [Dashboard]
│                             ↓
├─ Dashboard ──→ [View Stats] ──→ [Charts & Analytics]
├─ Groups ────→ [Manage Groups] ──→ [Create/Delete Groups]
├─ History ───→ [View Expenses] ──→ [Search/Filter/Sort]
├─ Stats ─────→ [Analytics] ──→ [Export CSV]
└─ Logout ────→ [Clear Session] ──→ [Login Page]
```

## 📊 Dashboard Flow

```
[Dashboard]
    ↓
[Load User Data]
    ↓
┌─ [Calculate Balances]
├─ [Display Cards] ──→ Total, You Owe, You're Owed
├─ [Generate Charts] ──→ Bar, Pie, Doughnut, Line
└─ [Recent Expenses] ──→ Last 5 expenses
    ↓
[Add Expense Button] ──→ [Add Expense Page]
```

## 👥 Group Management Flow

```
[Groups Page]
    ↓
[Display User Groups]
    ↓
┌─ [Create Group] ──→ [Modal Form] ──→ [Add Members] ──→ [Save]
└─ [Remove Group] ──→ [Confirmation] ──→ [Delete Group + Expenses]
```

## 💰 Expense Management Flow

```
[Add Expense]
    ↓
[Fill Form]
├─ Description
├─ Amount
├─ Date
├─ Group
├─ Category
├─ Paid By
└─ Notes
    ↓
[Submit] ──→ [Validate Data] ──→ [Calculate Split] ──→ [Save to Storage]
    ↓
[Update Dashboard]
```

## 🔍 History & Search Flow

```
[History Page]
    ↓
[Load All Expenses]
    ↓
┌─ [Search Input] ──→ [Filter by Description]
├─ [Category Filter] ──→ [Filter by Category]
├─ [Sort Options] ──→ [Sort by Date/Amount/Category]
└─ [Edit/Delete] ──→ [Modify Expense] ──→ [Update Storage]
```

## 📈 Statistics Flow

```
[Stats Page]
    ↓
[Calculate Statistics]
├─ Monthly Total
├─ Daily Average
├─ Top Category
└─ Total Groups
    ↓
[Export CSV] ──→ [Generate File] ──→ [Download]
```

## 🎨 Theme Toggle Flow

```
[Theme Toggle Click]
    ↓
[Get Current Theme]
    ↓
Light? ──Yes──→ [Switch to Dark]
  ↓ No              ↓
[Switch to Light] ←──┘
    ↓
[Update CSS Variables]
    ↓
[Update Icons]
    ↓
[Save to LocalStorage]
```

## 💾 Data Storage Flow

```
[User Action]
    ↓
[Process Data]
    ↓
[Update Arrays]
├─ users[]
├─ groups[]
└─ expenses[]
    ↓
[Save to LocalStorage]
    ↓
[Update UI]
```

## 🔐 Authentication Flow

```
[Login/Signup]
    ↓
[Validate Input]
    ↓
Valid? ──No──→ [Show Error]
  ↓ Yes
[Check Credentials] (Login) / [Create User] (Signup)
    ↓
Success? ──No──→ [Show Error]
  ↓ Yes
[Set currentUser]
    ↓
[Save to LocalStorage]
    ↓
[Redirect to Dashboard]
```

## 🔄 Real-time Updates

```
[Storage Event] ──→ [Detect Changes] ──→ [Update UI]
       ↑                                    ↓
[Other Tab Changes] ←─────────────────────────┘

[30s Timer] ──→ [Auto Refresh] ──→ [Update Dashboard]
```

## 📱 Responsive Flow

```
[Page Load]
    ↓
[Detect Screen Size]
    ↓
Mobile? ──Yes──→ [Mobile Layout]
  ↓ No              ↓
[Desktop Layout] ←──┘
    ↓
[Apply CSS Media Queries]
```