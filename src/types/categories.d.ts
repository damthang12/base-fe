export type PaginationResponse = {
  page: number;
  limit: number;
  total: number;
};
export interface CategoriesResponse extends PaginationResponse {
  categories: Category[];
}

export interface Category {
  id: number;
  name: string;
  code: string;
  description: string;
  status: string;
  tags: string[];
  sectionId: number;
  questionSize: number;
  acSize: number;
  sessionTime: number;
  createdAt: number;
  updatedAt: number;
}
