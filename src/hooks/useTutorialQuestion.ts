import { useQuery } from '@tanstack/react-query';

import config from '@/config';
import { useAuthStore } from '@/store/useAuthStore';

export const useTutorialQuestion = () => {
  const { token } = useAuthStore();
  const { data, isLoading, error } = useQuery<Survey>({
    queryKey: ['tutorial-question'],
    enabled: !!token,
    queryFn: async () => {
      const res = await fetch(
        `${config.API_BASE_URL}/api/v1/questions/onboarding`,
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const rsJson = await res.json();
      const onboardingSurvey: Survey = {
        id: rsJson.data.id,
        questions: Array.isArray(rsJson.data.questions)
          ? rsJson.data.questions.map(
              (question: {
                id: string;
                question: string;
                description: string;
                images: string;
                answer_opts: string[];
              }): SurveyQuestion => ({
                id: question.id,
                question: question.question,
                description: question.description,
                images: question.images,
                answerOpts: question.answer_opts,
              })
            )
          : null,
        deadline: rsJson.data.deadline,
      };
      console.log('tutorial question', rsJson);
      return onboardingSurvey;
    },
  });

  return { data, isLoading, error };
};
