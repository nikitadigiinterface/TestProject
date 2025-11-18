import React, {useEffect, useMemo} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import {useSelector, useDispatch} from 'react-redux';
import {COLORS} from '../config/constants';
import {COLUMN_TYPES} from '../config/constants';
import useApiFetch from '../hooks/useApiFetch';
import {storage} from '../utils/storage';
import {
  setTasks,
  addTask,
  deleteTask,
  moveTask,
  updateTasksFromAPI,
} from '../store/reducers/task';
import ToDoColumn from '../components/ToDoColumn';
import InProgressColumn from '../components/InProgressColumn';
import DoneColumn from '../components/DoneColumn';
import AddTaskForm from '../components/AddTaskForm';

const KanbanBoardScreen = () => {
  const dispatch = useDispatch();
  const {tasks, loading, error} = useSelector(state => state.task);
  const {data: apiTasks, refetch} = useApiFetch('/todos');

  // Load tasks from AsyncStorage on mount
  useEffect(() => {
    const loadSavedTasks = async () => {
      const savedTasks = await storage.getTasks();
      if (savedTasks.length > 0) {
        dispatch(setTasks(savedTasks));
      }
    };
    loadSavedTasks();
  }, [dispatch]);

  // Transform API tasks and merge with saved tasks
  useEffect(() => {
    if (apiTasks && apiTasks.length > 0 && tasks.length === 0) {
      // First time: transform API tasks
      dispatch(updateTasksFromAPI(apiTasks));
      const transformedTasks = apiTasks.slice(0, 10).map(task => ({
        id: task.id,
        title: task.title,
        completed: task.completed,
        userId: task.userId,
        column: task.completed ? COLUMN_TYPES.DONE : COLUMN_TYPES.TODO,
      }));
      dispatch(setTasks(transformedTasks));
      storage.saveTasks(transformedTasks);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiTasks]);

  // Save to AsyncStorage whenever tasks change
  useEffect(() => {
    if (tasks.length > 0) {
      storage.saveTasks(tasks);
    }
  }, [tasks]);

  const handleAddTask = title => {
    const newTask = {
      id: Date.now(),
      title,
      completed: false,
      column: COLUMN_TYPES.TODO,
    };
    dispatch(addTask(newTask));
  };

  const handleDeleteTask = id => {
    dispatch(deleteTask(id));
  };

  const handleMoveTask = (id, newColumn) => {
    dispatch(moveTask({id, newColumn}));
  };

  const todoTasks = useMemo(
    () => tasks.filter(task => task.column === COLUMN_TYPES.TODO),
    [tasks],
  );
  const inProgressTasks = useMemo(
    () => tasks.filter(task => task.column === COLUMN_TYPES.IN_PROGRESS),
    [tasks],
  );
  const doneTasks = useMemo(
    () => tasks.filter(task => task.column === COLUMN_TYPES.DONE),
    [tasks],
  );

  if (loading && tasks.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.PRIMARY} />
        <Text style={styles.loadingText}>Loading tasks...</Text>
      </View>
    );
  }

  if (error && tasks.length === 0) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Error: {error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={refetch}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>Kanban Board</Text>
          <Text style={styles.subtitle}>Manage your tasks efficiently</Text>
          {error && (
            <Text style={styles.errorMessage}>
              Warning: {error} (using saved tasks)
            </Text>
          )}
        </View>
      </View>

      <View style={styles.formContainer}>
        <AddTaskForm onAdd={handleAddTask} loading={loading} />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.boardScroll}
        contentContainerStyle={styles.boardContent}>
        <View style={styles.board}>
          <ToDoColumn
            tasks={todoTasks}
            onDelete={handleDeleteTask}
            onMove={handleMoveTask}
          />
          <InProgressColumn
            tasks={inProgressTasks}
            onDelete={handleDeleteTask}
            onMove={handleMoveTask}
          />
          <DoneColumn
            tasks={doneTasks}
            onDelete={handleDeleteTask}
            onMove={handleMoveTask}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.LIGHT_GRAY,
  },
  headerContainer: {
    backgroundColor: COLORS.PRIMARY,
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  header: {
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.WHITE,
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.WHITE,
    opacity: 0.9,
    marginBottom: 4,
  },
  errorMessage: {
    color: COLORS.WARNING,
    fontSize: 11,
    marginTop: 8,
    textAlign: 'center',
  },
  formContainer: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 16,
  },
  boardScroll: {
    flex: 1,
  },
  boardContent: {
    paddingVertical: 16,
  },
  board: {
    flexDirection: 'row',
    paddingHorizontal: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 18,
    color: COLORS.DARK_GRAY,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  errorText: {
    fontSize: 18,
    color: COLORS.DANGER,
  },
  retryButton: {
    backgroundColor: COLORS.PRIMARY,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 4,
  },
  retryButtonText: {
    color: COLORS.WHITE,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default KanbanBoardScreen;

