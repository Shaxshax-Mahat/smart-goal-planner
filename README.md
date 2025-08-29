# Smart Goal Planner

A React application for managing financial goals with full CRUD functionality, built for a fintech company code challenge.

## Features

- **CRUD Operations**: Create, Read, Update, and Delete financial goals
- **Progress Tracking**: Visual progress bars for each goal
- **Deposit Management**: Add deposits to any goal
- **Overview Dashboard**: Total goals, total savings, and goal status tracking
- **Deadline Warnings**: Automatic warnings for goals with deadlines within 30 days
- **Overdue Detection**: Mark goals as overdue when deadlines pass without completion
- **Data Persistence**: Uses json-server to simulate a REST API with local db.json storage

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start json-server (in a separate terminal):
```bash
npm run server
```
This will start the JSON server on http://localhost:3000

3. Start the React application (in another terminal):
```bash
npm run dev
```
This will start the React app on http://localhost:3001

### Usage

1. **View Goals**: All goals are displayed in a grid layout with progress bars
2. **Add Goal**: Click "Add New Goal" to create a new financial goal
3. **Edit Goal**: Click "Edit" on any goal card to modify its details
4. **Add Deposit**: Click "Add Deposit" to contribute to a goal
5. **Delete Goal**: Click "Delete" to remove a goal
6. **Track Progress**: View progress bars, remaining amounts, and deadline status

## API Endpoints

The application uses json-server to provide REST API endpoints:

- `GET /goals` - Fetch all goals
- `POST /goals` - Create a new goal
- `PUT /goals/:id` - Update a goal
- `PATCH /goals/:id` - Partial update (e.g., add deposit)
- `DELETE /goals/:id` - Delete a goal

## Data Structure

Each goal has the following structure:
```json
{
  "id": "string",
  "name": "string",
  "targetAmount": number,
  "savedAmount": number,
  "category": "string",
  "deadline": "YYYY-MM-DD",
  "createdAt": "YYYY-MM-DD"
}
```

## Components

- **App**: Main application component with state management
- **GoalList**: Displays all goals in a grid
- **GoalCard**: Individual goal card with progress and actions
- **GoalForm**: Form for adding/editing goals
- **DepositForm**: Form for adding deposits to goals
- **Overview**: Dashboard with financial overview and goal status

## Technologies Used

- React 18
- Vite (build tool)
- Axios (HTTP client)
- json-server (mock REST API)
- CSS3 (styling)

## Development

The application includes:
- Error handling for API calls
- Form validation
- Responsive design
- Progress visualization
- Deadline tracking with warnings
- Currency formatting
- Clean component structure

## Future Enhancements

- User authentication
- Goal categories with filtering
- Export functionality
- Notifications for approaching deadlines
- Charts and analytics
- Mobile app version
