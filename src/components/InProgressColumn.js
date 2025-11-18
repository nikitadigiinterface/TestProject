import React, {useMemo} from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import TaskCard from './TaskCard';
import {COLORS} from '../config/constants';

const InProgressColumn = ({tasks, onDelete, onMove}) => {
  const memoizedTasks = useMemo(() => tasks, [tasks]);

  return (
    <View style={styles.column}>
      <View style={styles.headerCard}>
        <View style={styles.header}>
          <Text style={styles.title}>In Progress</Text>
          <View style={styles.countContainer}>
            <Text style={styles.count}>{memoizedTasks.length}</Text>
          </View>
        </View>
      </View>
      <ScrollView style={styles.tasksContainer} showsVerticalScrollIndicator={false}>
        {memoizedTasks.length === 0 ? (
          <Text style={styles.emptyText}>No tasks</Text>
        ) : (
          memoizedTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={onDelete}
              onMove={onMove}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  column: {
    width: 320,
    backgroundColor: COLORS.WHITE,
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 8,
    minHeight: 500,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerCard: {
    marginBottom: 16,
    borderRadius: 10,
    backgroundColor: '#F8F9FA',
    padding: 14,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.WARNING,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.PRIMARY,
  },
  countContainer: {
    backgroundColor: COLORS.SECONDARY,
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  count: {
    color: COLORS.WHITE,
    fontSize: 14,
    fontWeight: '600',
  },
  tasksContainer: {
    flex: 1,
  },
  emptyText: {
    textAlign: 'center',
    color: COLORS.DARK_GRAY,
    fontSize: 14,
    marginTop: 40,
  },
});

export default InProgressColumn;

