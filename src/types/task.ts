export interface TaskModel {
  id?: string;

  userId: string;

  title: string;

  description: string;

  category: string;

  priority: string;

  completed: boolean;

  dueDate: any;

  createdAt?: any;
}
