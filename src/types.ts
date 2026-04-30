export interface CSVRow {
  [key: string]: string;
}

export interface Project {
  id: string;
  name: string;
  csvData: CSVRow[];
  headers: string[];
  template: string;
  titleTemplate: string;
  slugTemplate: string;
  createdAt: number;
}

export interface GeneratedPage {
  title: string;
  content: string;
  slug: string;
  data: CSVRow;
}
