import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

const TASK_COLLECTION = 'tasks';

/**
 * Add Task
 */
export const addTask = async (
  title: string,
  description: string,
  category: string,
  priority: string,
  dueDate: Date,
) => {
  const uid = auth().currentUser?.uid;

  if (!uid) {
    throw new Error('User not logged in');
  }

  await firestore().collection(TASK_COLLECTION).add({
    userId: uid,
    title,
    description,
    category,
    priority,
    completed: false,
    dueDate: firestore.Timestamp.fromDate(dueDate),
    createdAt: firestore.FieldValue.serverTimestamp(),
  });
};

/**
 * Listen to Tasks
 */
export const subscribeTasks = (
  callback: (tasks: any[]) => void,
) => {
  const uid = auth().currentUser?.uid;

  if (!uid) {
    callback([]);
    return () => {};
  }

  return firestore()
    .collection(TASK_COLLECTION)
    .where('userId', '==', uid)
    .onSnapshot(
      snapshot => {
        const tasks = snapshot.docs
          .map(doc => ({
            id: doc.id,
            ...doc.data(),
          }))
          .sort((a: any, b: any) => {
            if (!a.dueDate || !b.dueDate) {
              return 0;
            }

            return (
              a.dueDate.seconds -
              b.dueDate.seconds
            );
          });

        callback(tasks);
      },
      error => {
        console.log('Subscribe Error:', error);
        callback([]);
      },
    );
};

/**
 * Get One Task
 */
export const getTask = async (taskId: string) => {
  const doc = await firestore()
    .collection(TASK_COLLECTION)
    .doc(taskId)
    .get();

  if (!doc.exists) {
    return null;
  }

  return {
    id: doc.id,
    ...doc.data(),
  };
};

/**
 * Update Task
 */
export const updateTask = async (
  taskId: string,
  data: any,
) => {
  await firestore()
    .collection(TASK_COLLECTION)
    .doc(taskId)
    .update(data);
};

/**
 * Update Status
 */
export const updateTaskStatus = async (
  taskId: string,
  completed: boolean,
) => {
  await firestore()
    .collection(TASK_COLLECTION)
    .doc(taskId)
    .update({
      completed,
    });
};

/**
 * Delete Task
 */
export const deleteTask = async (
  taskId: string,
) => {
  await firestore()
    .collection(TASK_COLLECTION)
    .doc(taskId)
    .delete();
};