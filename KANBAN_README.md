# Kanban Board - React Native Application

A React Native Kanban board application with Redux state management, following a similar structure to the ProposeDating project.

## Features

1. **Three Columns**: To Do, In Progress, Done
2. **Task Management**:
   - Fetches tasks from JSONPlaceholder API (`/todos` endpoint) on mount
   - Add new tasks via form
   - Delete tasks with confirmation alert
   - Move tasks between columns using arrow buttons
3. **Redux State Management**: Centralized state management using Redux Toolkit
4. **Stack Navigation**: React Navigation stack navigator for screen management
5. **Custom Hook**: `useApiFetch` for API fetching with loading and error states
6. **Error Boundary**: Catches rendering errors and displays fallback UI with retry option
7. **Optimization**: Uses `React.memo` for TaskCard and `useMemo` for filtered tasks
8. **Persistence**: Saves task state to AsyncStorage to retain changes on app restart
9. **Styling**: Custom StyleSheet styling (no Tailwind CSS)

## Project Structure

```
src/
├── api/
│   └── config.js              # Axios API configuration
├── components/
│   ├── ErrorBoundary.js       # Error boundary component
│   ├── TaskCard.js            # Individual task card (memoized)
│   ├── KanbanColumn.js        # Column component
│   └── AddTaskForm.js         # Form to add new tasks
├── config/
│   └── constants.js          # Constants (colors, API URLs, etc.)
├── hooks/
│   └── useApiFetch.js         # Custom hook for API fetching
├── navigation/
│   └── StackNavigation.js     # Stack navigation setup
├── screens/
│   └── KanbanBoardScreen.js   # Main Kanban board screen
├── store/
│   ├── index.js               # Redux store configuration
│   └── reducers/
│       └── task.js             # Task reducer with actions
└── utils/
    └── storage.js             # AsyncStorage utilities
```

## Installation

```bash
npm install
# or
yarn install
```

## Dependencies

- react: ^19.1.1
- react-native: ^0.82.1
- @reduxjs/toolkit: ^2.9.0
- react-redux: ^9.2.0
- @react-navigation/native: ^7.1.17
- @react-navigation/native-stack: ^7.3.26
- react-native-screens: ^4.16.0
- react-native-gesture-handler: ^2.28.0
- @react-native-async-storage/async-storage: ^2.2.0
- axios: ^1.12.2

## Key Components

- **KanbanBoardScreen**: Main screen component that manages task state via Redux
- **TaskCard**: Memoized component for individual tasks with move/delete actions
- **KanbanColumn**: Displays tasks for a specific column with useMemo optimization
- **AddTaskForm**: Form component for adding new tasks
- **ErrorBoundary**: Catches and handles React errors with retry functionality

## Redux Store

The Redux store manages:
- Tasks array
- Loading state
- Error state

Actions available:
- `setTasks`: Set all tasks
- `addTask`: Add a new task
- `deleteTask`: Delete a task by ID
- `moveTask`: Move a task to a different column
- `setLoading`: Set loading state
- `setError`: Set error state
- `updateTasksFromAPI`: Update tasks from API response

## API Integration

The app fetches tasks from `https://jsonplaceholder.typicode.com/todos` on initial load. The first 10 tasks are transformed and assigned to columns based on their completion status.

## AsyncStorage

Tasks are automatically saved to AsyncStorage whenever they change. On app restart, saved tasks are loaded first, then API data is merged if needed.

## Navigation

Uses React Navigation's Stack Navigator. Currently configured with a single screen (KanbanBoard), but can be easily extended.

## Notes

- All files are in JavaScript (no TypeScript)
- Similar component structure to ProposeDating project
- Intermediate-level implementation
- Horizontal scroll for columns on mobile devices
- Uses React Native StyleSheet for styling
