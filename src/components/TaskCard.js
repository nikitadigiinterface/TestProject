import React, {memo} from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Alert} from 'react-native';
import {COLORS} from '../config/constants';
import {COLUMN_TYPES} from '../config/constants';

const TaskCard = memo(({task, onDelete, onMove}) => {
  const buttonPressRef = React.useRef(false);

  const handleDelete = () => {
    buttonPressRef.current = true;
    Alert.alert('Delete Task', 'Are you sure you want to delete this task?', [
      {text: 'Cancel', style: 'cancel', onPress: () => {
        setTimeout(() => { buttonPressRef.current = false; }, 100);
      }},
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          onDelete(task.id);
          setTimeout(() => { buttonPressRef.current = false; }, 100);
        },
      },
    ]);
  };

  const handleCardPress = () => {
    if (buttonPressRef.current) {
      buttonPressRef.current = false;
      return;
    }

    const columns = [COLUMN_TYPES.TODO, COLUMN_TYPES.IN_PROGRESS, COLUMN_TYPES.DONE];
    const currentIndex = columns.indexOf(task.column);
    
    const options = [];
    
    // Add move left option
    if (currentIndex > 0) {
      const leftColumn = columns[currentIndex - 1];
      const leftTitle = leftColumn === COLUMN_TYPES.TODO ? 'To Do' : 
                        leftColumn === COLUMN_TYPES.IN_PROGRESS ? 'In Progress' : 'Done';
      options.push({
        text: `Move to ${leftTitle}`,
        onPress: () => onMove(task.id, leftColumn),
      });
    }
    
    // Add move right option
    if (currentIndex < columns.length - 1) {
      const rightColumn = columns[currentIndex + 1];
      const rightTitle = rightColumn === COLUMN_TYPES.TODO ? 'To Do' : 
                         rightColumn === COLUMN_TYPES.IN_PROGRESS ? 'In Progress' : 'Done';
      options.push({
        text: `Move to ${rightTitle}`,
        onPress: () => onMove(task.id, rightColumn),
      });
    }
    
    if (options.length > 0) {
      Alert.alert(
        'Move Task',
        `Where would you like to move "${task.title}"?`,
        [
          ...options,
          {text: 'Cancel', style: 'cancel'},
        ],
        {cancelable: true}
      );
    }
  };

  const handleMove = direction => {
    const columns = [COLUMN_TYPES.TODO, COLUMN_TYPES.IN_PROGRESS, COLUMN_TYPES.DONE];
    const currentIndex = columns.indexOf(task.column);

    if (direction === 'left' && currentIndex > 0) {
      onMove(task.id, columns[currentIndex - 1]);
    } else if (direction === 'right' && currentIndex < columns.length - 1) {
      onMove(task.id, columns[currentIndex + 1]);
    }
  };

  const getLeftButtonTitle = () => {
    if (task.column === COLUMN_TYPES.IN_PROGRESS) return 'To Do';
    if (task.column === COLUMN_TYPES.DONE) return 'In Progress';
    return 'Previous';
  };

  const getRightButtonTitle = () => {
    if (task.column === COLUMN_TYPES.TODO) return 'In Progress';
    if (task.column === COLUMN_TYPES.IN_PROGRESS) return 'Done';
    return 'Next';
  };

  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={handleCardPress}
      activeOpacity={0.7}>
      <View style={styles.header}>
        <Text style={styles.title}>{task.title}</Text>
        <TouchableOpacity 
          style={styles.deleteButton} 
          onPress={handleDelete}>
          <Text style={styles.deleteText}>×</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.moveButton,
            task.column === COLUMN_TYPES.TODO && styles.disabledButton,
          ]}
          onPressIn={() => {
            buttonPressRef.current = true;
          }}
          onPress={() => {
            handleMove('left');
            setTimeout(() => { buttonPressRef.current = false; }, 200);
          }}
          disabled={task.column === COLUMN_TYPES.TODO}>
          <Text style={styles.moveButtonText}>
            ← {getLeftButtonTitle()}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.moveButton,
            styles.rightButton,
            task.column === COLUMN_TYPES.DONE && styles.disabledButton,
          ]}
          onPressIn={() => {
            buttonPressRef.current = true;
          }}
          onPress={() => {
            handleMove('right');
            setTimeout(() => { buttonPressRef.current = false; }, 200);
          }}
          disabled={task.column === COLUMN_TYPES.DONE}>
          <Text style={styles.moveButtonText}>
            {getRightButtonTitle()} →
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
});

TaskCard.displayName = 'TaskCard';

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.WHITE,
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.GRAY,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.PRIMARY,
    flex: 1,
    marginRight: 8,
  },
  deleteButton: {
    backgroundColor: 'transparent',
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  },
  deleteText: {
    fontSize: 24,
    color: COLORS.DANGER,
    fontWeight: 'bold',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  moveButton: {
    backgroundColor: COLORS.SECONDARY,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 4,
    minWidth: 100,
    alignItems: 'center',
  },
  rightButton: {
    marginLeft: 8,
  },
  moveButtonText: {
    color: COLORS.WHITE,
    fontSize: 12,
    fontWeight: '600',
  },
  disabledButton: {
    opacity: 0.5,
  },
});

export default TaskCard;

