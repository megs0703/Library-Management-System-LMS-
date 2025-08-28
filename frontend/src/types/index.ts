export interface User {
  id: number;
  username: string;
  role: 'Admin' | 'Librarian' | 'Student';
}

export interface Book {
  book_id: number;
  title: string;
  author: string;
  isbn: string;
  category: string;
  status: 'available' | 'issued';
}

export interface Member {
  member_id: number;
  name: string;
  email: string;
  phone: string;
  membership_type: 'Student' | 'Staff' | 'Faculty';
}

export interface Transaction {
  transaction_id: number;
  book_id: number;
  member_id: number;
  issued_by: number;
  issue_date: string;
  due_date: string;
  return_date?: string;
  fine: number;
  title?: string;
  author?: string;
  member_name?: string;
}