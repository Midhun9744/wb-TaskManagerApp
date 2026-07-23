import React, { useEffect, useMemo, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import {
  subscribeTasks,
  deleteTask,
  updateTaskStatus,
} from '../services/taskService';

const Home = () => {
  const navigation = useNavigation<any>();

  const [tasks, setTasks] = useState<any[]>([]);
  const [search, setSearch] = useState('');

  const [loading, setLoading] = useState(true);

  const [priorityFilter, setPriorityFilter] =
    useState('All');

  const [statusFilter, setStatusFilter] =
    useState('All');

  useEffect(() => {
    const unsubscribe = subscribeTasks(data => {
      setTasks(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredTasks = useMemo(() => {
    let data = [...tasks];

    // Search
    if (search.trim() !== '') {
      data = data.filter(task =>
        task.title
          ?.toLowerCase()
          .includes(search.toLowerCase()),
      );
    }

    // Priority
    if (priorityFilter !== 'All') {
      data = data.filter(
        task => task.priority === priorityFilter,
      );
    }

    // Status
    if (statusFilter === 'Completed') {
      data = data.filter(task => task.completed);
    }

    if (statusFilter === 'Incomplete') {
      data = data.filter(task => !task.completed);
    }

    // Sort by Due Date
    
    data.sort((a, b) => {
      if (!a.dueDate || !b.dueDate) {
        return 0;
      }

      return (
        a.dueDate.seconds -
        b.dueDate.seconds
      );
    });

    return data;
  }, [
    tasks,
    search,
    priorityFilter,
    statusFilter,
  ]);

  const handleDelete = (id: string) => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteTask(id);
            } catch (error) {
              console.log(error);
            }
          },
        },
      ],
    );
  };



  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator
          size="large"
          color="#6C63FF"
        />
      </View>
    );
  }
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>My Tasks</Text>
        <Text style={styles.subHeading}>
          Manage your daily tasks
        </Text>
      </View>

      {/* Search */}

      <View style={styles.searchContainer}>
        <Icon
          name="magnify"
          size={22}
          color="#888"
        />

        <TextInput
          style={styles.searchInput}
          placeholder="Search task..."
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Priority Filter */}

      <View style={styles.filterContainer}>

        {['All', 'Low', 'Medium', 'High'].map(
          item => (
            <TouchableOpacity
              key={item}
              style={[
                styles.filterButton,
                priorityFilter === item &&
                styles.activeFilter,
              ]}
              onPress={() =>
                setPriorityFilter(item)
              }>

              <Text
                style={[
                  styles.filterText,
                  priorityFilter === item &&
                  styles.activeFilterText,
                ]}>
                {item}
              </Text>

            </TouchableOpacity>
          ),
        )}

      </View>

      {/* Status Filter */}

      <View style={styles.filterContainer}>

        {[
          'All',
          'Completed',
          'Incomplete',
        ].map(item => (
          <TouchableOpacity
            key={item}
            style={[
              styles.filterButton,
              statusFilter === item &&
              styles.activeFilter,
            ]}
            onPress={() =>
              setStatusFilter(item)
            }>

            <Text
              style={[
                styles.filterText,
                statusFilter === item &&
                styles.activeFilterText,
              ]}>
              {item}
            </Text>

          </TouchableOpacity>
        ))}

      </View>

      {filteredTasks.length === 0 ? (

        <View style={styles.emptyContainer}>

          <Icon
            name="clipboard-text-outline"
            size={90}
            color="#C0C0C0"
          />

          <Text style={styles.emptyTitle}>
            No Tasks Yet
          </Text>

          <Text style={styles.emptySubtitle}>
            Tap + to create your first task.
          </Text>

        </View>

      ) : (

        <FlatList
          data={filteredTasks}
          keyExtractor={item => item.id}
          contentContainerStyle={{
            padding: 20,
            paddingBottom: 120,
          }}
          renderItem={({ item }) => (
            <View style={styles.card}>

              {/* Top Row */}

              <View style={styles.cardHeader}>

                {/* Complete / Incomplete */}

                <TouchableOpacity
                  onPress={() =>
                    updateTaskStatus(
                      item.id,
                      !item.completed,
                    )
                  }>

                  <Icon
                    name={
                      item.completed
                        ? 'checkbox-marked-circle'
                        : 'checkbox-blank-circle-outline'
                    }
                    size={28}
                    color={
                      item.completed
                        ? '#4CAF50'
                        : '#6C63FF'
                    }
                  />

                </TouchableOpacity>

                <View style={{ flex: 1, marginLeft: 12 }}>

                  <Text
                    style={[
                      styles.taskTitle,
                      item.completed && {
                        textDecorationLine:
                          'line-through',
                        color: '#999',
                      },
                    ]}>

                    {item.title}

                  </Text>

                  <Text style={styles.description}>
                    {item.description}
                  </Text>

                </View>

              </View>

              {/* Priority & Due Date */}

              <View style={styles.infoRow}>

                <View
                  style={[
                    styles.priorityBadge,
                    {
                      backgroundColor:
                        item.priority === 'High'
                          ? '#FF5252'
                          : item.priority === 'Medium'
                            ? '#FFA726'
                            : '#66BB6A',
                    },
                  ]}>

                  <Text style={styles.priorityText}>
                    {item.priority}
                  </Text>

                </View>

                <Text style={styles.dateText}>
                  Due:{' '}
                  {item.dueDate
                    ? new Date(
                      item.dueDate.seconds *
                      1000,
                    ).toLocaleDateString()
                    : 'N/A'}
                </Text>

              </View>

              {/* Buttons */}

              <View style={styles.buttonRow}>
                {/* Edit */}
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() =>
                    navigation.navigate('AddTask', {
                      task: item,
                    })
                  }>
                  <Text style={styles.buttonText}>Edit</Text>
                </TouchableOpacity>

                {/* Delete */}
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDelete(item.id)}>
                  <Text style={styles.buttonText}>Delete</Text>
                </TouchableOpacity>
              </View>

            </View>
          )}
        />

      )}

      {/* Floating Add Button */}

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddTask')}>
        <Icon
          name="plus"
          size={30}
          color="#FFF"
        />
      </TouchableOpacity>

    </SafeAreaView>
  );

};

export default Home;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#222',
  },

  subHeading: {
    fontSize: 15,
    color: '#777',
    marginTop: 4,
  },

  searchContainer: {
    marginHorizontal: 20,
    marginVertical: 15,
    backgroundColor: '#FFF',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    elevation: 2,
  },

  searchInput: {
    flex: 1,
    height: 50,
    marginLeft: 10,
    fontSize: 16,
  },

  filterContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: 20,
    marginBottom: 10,
  },

  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#FFF',
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
    elevation: 2,
  },

  activeFilter: {
    backgroundColor: '#6C63FF',
  },

  filterText: {
    color: '#444',
    fontWeight: '600',
  },

  activeFilterText: {
    color: '#FFF',
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },

  emptyTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 20,
    color: '#333',
  },

  emptySubtitle: {
    marginTop: 10,
    fontSize: 15,
    color: '#777',
    textAlign: 'center',
  },

  card: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  taskTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
  },

  description: {
    marginTop: 6,
    color: '#666',
    fontSize: 14,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
  },

  priorityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },

  priorityText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 13,
  },

  dateText: {
    color: '#666',
    fontSize: 13,
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 18,
  },

  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 10,
    marginRight: 10,
  },

  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F44336',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 10,
  },

  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
    marginLeft: 5,
  },

  fab: {
    position: 'absolute',
    right: 25,
    bottom: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#6C63FF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
  },
});