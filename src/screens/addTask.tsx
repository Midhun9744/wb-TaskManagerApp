import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';

import {
  useNavigation,
  useRoute,
} from '@react-navigation/native';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import {
  addTask,
  updateTask,
} from '../services/taskService';

const AddTask = () => {
  const navigation = useNavigation<any>();

  const route = useRoute<any>();

  const task = route.params?.task;

  const [title, setTitle] = useState(
    task?.title ?? '',
  );

  const [description, setDescription] =
    useState(task?.description ?? '');

  const [category, setCategory] =
    useState(task?.category ?? 'Personal');

  const [priority, setPriority] =
    useState(task?.priority ?? 'Medium');

  const [loading, setLoading] =
    useState(false);

  const dueDate = task?.dueDate
    ? new Date(task.dueDate.seconds * 1000)
    : new Date();

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert(
        'Validation',
        'Please enter task title',
      );
      return;
    }

    try {
      setLoading(true);

      if (task) {
        await updateTask(task.id, {
          title,
          description,
          category,
          priority,
          dueDate,
        });

        Alert.alert(
          'Success',
          'Task Updated Successfully',
        );
      } else {
        await addTask(
          title,
          description,
          category,
          priority,
          dueDate,
        );

        Alert.alert(
          'Success',
          'Task Added Successfully',
        );
      }

      navigation.goBack();
    } catch (error) {
      console.log(error);

      Alert.alert(
        'Error',
        'Unable to save task',
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: 20,
        }}>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Icon
            name="arrow-left"
            size={24}
            color="#333"
          />
        </TouchableOpacity>

        <Text style={styles.heading}>
          {task ? 'Edit Task' : 'Add New Task'}
        </Text>

        <Text style={styles.subHeading}>
          {task
            ? 'Update your task details'
            : 'Fill in the details below'}
        </Text>

        {/* Title */}

        <Text style={styles.label}>
          Task Title
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Enter task title"
          value={title}
          onChangeText={setTitle}
        />

        {/* Description */}

        <Text style={styles.label}>
          Description
        </Text>

        <TextInput
          style={[
            styles.input,
            styles.descriptionInput,
          ]}
          placeholder="Enter description"
          multiline
          value={description}
          onChangeText={setDescription}
        />

        {/* Category */}

        <Text style={styles.label}>
          Category
        </Text>

        <View style={styles.row}>
          {[
            'Personal',
            'Work',
            'Study',
          ].map(item => (
            <TouchableOpacity
              key={item}
              style={[
                styles.chip,
                category === item &&
                styles.selectedChip,
              ]}
              onPress={() =>
                setCategory(item)
              }>
              <Text
                style={[
                  styles.chipText,
                  category === item &&
                  styles.selectedChipText,
                ]}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Priority */}

        <Text style={styles.label}>
          Priority
        </Text>

        <View style={styles.row}>
          {[
            'Low',
            'Medium',
            'High',
          ].map(item => (
            <TouchableOpacity
              key={item}
              style={[
                styles.chip,
                priority === item &&
                styles.selectedChip,
              ]}
              onPress={() =>
                setPriority(item)
              }>
              <Text
                style={[
                  styles.chipText,
                  priority === item &&
                  styles.selectedChipText,
                ]}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Save Button */}

        <TouchableOpacity
          style={styles.saveButton}
          disabled={loading}
          onPress={handleSave}>

          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text
              style={styles.saveButtonText}>
              {task
                ? 'Update Task'
                : 'Save Task'}
            </Text>
          )}

        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },

  backButton: {
    width: 45,
    height: 45,
    borderRadius: 22,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    marginBottom: 20,
  },

  heading: {
    fontSize: 30,
    fontWeight: '700',
    color: '#222',
  },

  subHeading: {
    marginTop: 5,
    marginBottom: 30,
    color: '#777',
    fontSize: 15,
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 15,
  },

  input: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 14,
    fontSize: 16,
    elevation: 2,
  },

  descriptionInput: {
    height: 120,
    textAlignVertical: 'top',
  },

  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 5,
  },

  chip: {
    backgroundColor: '#E9E9E9',
    borderRadius: 25,
    paddingHorizontal: 18,
    paddingVertical: 10,
    marginRight: 10,
    marginBottom: 10,
  },

  selectedChip: {
    backgroundColor: '#6C63FF',
  },

  chipText: {
    color: '#333',
    fontWeight: '600',
  },

  selectedChipText: {
    color: '#FFF',
  },

  saveButton: {
    marginTop: 40,
    backgroundColor: '#6C63FF',
    borderRadius: 15,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    marginBottom: 40,
  },

  saveButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
  },
});

export default AddTask;