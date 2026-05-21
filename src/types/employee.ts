export interface Employee {
  id: string;
  name: string;
  role: string;
  color: string;
  avatar: string;
  schedule: {
    [day: string]: { start: string; end: string } | null;
  };
}
