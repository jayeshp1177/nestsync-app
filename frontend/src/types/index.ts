export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Expense {
  id: number;
  description: string;
  amount: number;
  payerName: string;
}


export interface Chore {
  id: number;
  title: string;
  description: string;
  dueDate: string;
  assignedTo: string;
  status: string; // "Pending Tasks", "In Progress", or "Completed"
}