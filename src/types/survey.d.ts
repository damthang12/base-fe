interface Survey {
  id: string;
  // title: string;
  // description: string;
  // banner: string;
  // tags: string[];
  questions: SurveyQuestion[];
  // createdAt: string;
  // updatedAt: string;
  deadline: number;
}

interface SurveyQuestion {
  id: string;
  question: string;
  description: string;
  images: string;
  answerOpts: string[];
}

interface SurveyResult {
  httpCode: number;
  msg: string;
  requestId: string;
  data: {
    result: string;
    reward: string;
    signData: string;
    referrer: string;
    refAmount: string;
  };
}
