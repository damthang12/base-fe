export interface Pagination {
  page?: number;
  limit?: number;
}

export interface Explore extends Pagination {
  type?: string;
  name?: string;
  tag?: string;
  surveyName?: string;
  order?: string;
  orderBy?: string;
}
