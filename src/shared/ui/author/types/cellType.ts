export interface AuthorIdentity {
  id: number;
  name: string;
  role?: string;
}

export interface AuthorCellType {
  author: AuthorIdentity;
  className?: string;
  nameClassName?: string;
}
