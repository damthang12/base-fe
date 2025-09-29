export interface RefereeOverview {
    id: string
    username: string
    avatar: string
    email: string
    phoneNumber: string
    totalBalance: string
    selfEarn: string
    refEarn: string
    refCode: string
    stats: Stats
  }
  
  export interface Stats {
    streak: number
    winRate: number
    isCompletedTutorial: boolean
  }

  export interface Referee {
    address: string
    date: string
    amount: string
  }
  