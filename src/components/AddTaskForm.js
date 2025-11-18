import React, {useState} from 'react';
import {View, TextInput, TouchableOpacity, Text, StyleSheet} from 'react-native';
import {COLORS} from '../config/constants';

const AddTaskForm = ({onAdd, loading}) => {
  const [title, setTitle] = useState('');

  const handleSubmit = () => {
    if (title.trim()) {
      onAdd(title.trim());
      setTitle('');
    }
  };

  return (
    <View style={styles.form}>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Enter task title..."
        style={styles.input}
        editable={!loading}
        placeholderTextColor={COLORS.DARK_GRAY}
      />
      <TouchableOpacity
        style={[styles.button, (!title.trim() || loading) && styles.disabledButton]}
        onPress={handleSubmit}
        disabled={loading || !title.trim()}>
        <Text style={styles.buttonText}>
          {loading ? 'Adding...' : 'Add Task'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  form: {
    flexDirection: 'row',
    backgroundColor: COLORS.WHITE,
    borderRadius: 12,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  input: {
    flex: 1,
    padding: 14,
    fontSize: 16,
    borderWidth: 0,
    borderRadius: 8,
    color: COLORS.PRIMARY,
    backgroundColor: '#F8F9FA',
  },
  button: {
    backgroundColor: COLORS.PRIMARY,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 8,
    justifyContent: 'center',
    marginLeft: 8,
  },
  buttonText: {
    color: COLORS.WHITE,
    fontSize: 16,
    fontWeight: '700',
  },
  disabledButton: {
    opacity: 0.5,
  },
});

export default AddTaskForm;

