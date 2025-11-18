import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {useSelector, useDispatch} from 'react-redux';
import {useRoute, useNavigation} from '@react-navigation/native';
import {COLORS} from '../config/constants';
import {COLUMN_TYPES} from '../config/constants';
import TaskCard from '../components/TaskCard';
import {
  deleteTask,
  moveTask,
} from '../store/reducers/task';

const TaskListScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {columnType, columnTitle} = route.params;
  const {tasks} = useSelector(state => state.task);

  const filteredTasks = tasks.filter(task => task.column === columnType);

  const handleDeleteTask = id => {
    dispatch(deleteTask(id));
  };

  const handleMoveTask = (id, newColumn) => {
    dispatch(moveTask({id, newColumn}));
  };

  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: columnTitle,
      headerShown: true,
      headerStyle: {
        backgroundColor: COLORS.PRIMARY,
      },
      headerTintColor: COLORS.WHITE,
      headerTitleStyle: {
        fontWeight: 'bold',
      },
    });
  }, [navigation, columnTitle]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.countText}>
          {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'}
        </Text>
      </View>

      <ScrollView
        style={styles.listContainer}
        showsVerticalScrollIndicator={false}>
        {filteredTasks.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No tasks in this column</Text>
          </View>
        ) : (
          filteredTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={handleDeleteTask}
              onMove={handleMoveTask}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.LIGHT_GRAY,
  },
  header: {
    backgroundColor: COLORS.WHITE,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.GRAY,
  },
  countText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.DARK_GRAY,
  },
  listContainer: {
    flex: 1,
    padding: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 100,
  },
  emptyText: {
    fontSize: 18,
    color: COLORS.DARK_GRAY,
    textAlign: 'center',
  },
});

export default TaskListScreen;

