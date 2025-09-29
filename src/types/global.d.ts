interface UserProfile {
  avatar: string;
  createdAt: number;
  email: string;
  id: string;
  phoneNumber: string;
  refEarn: string;
  role: string;
  selfEarn: string;
  refCode: string;
  status: string;
  totalBalance: string;
  updatedAt: number;
  username: string;
  stats: {
    streak: number;
    winRate: number;
    isCompletedTutorial: boolean;
  };
}



export type Pagination = {
  page?: number;
  limit?: number;
};