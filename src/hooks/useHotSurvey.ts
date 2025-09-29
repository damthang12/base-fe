import { useQuery } from "@tanstack/react-query";

import config from '@/config';
import { useAuth } from '@/hooks/useAuth.ts';

export const useHotSurvey = (categoryId?: number | string) => {
  const {token} = useAuth();
  
  const { data, isLoading, error } = useQuery({
    queryKey: ['hot-survey', String(categoryId ?? '')],
    enabled:
      categoryId !== undefined &&
      categoryId !== null &&
      String(categoryId).trim() !== '',
    queryFn: async () => {
      const url = new URL('/api/v1/questions/sheet', config.API_BASE_URL);
      url.searchParams.set('category_id', String(categoryId));
      const res = await fetch(url.toString(), {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' , 'Authorization': `Bearer ${token}`},
      });
      
      const rsJson = await res.json();
      const survey: Survey = {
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
      console.log(rsJson);
      
      return survey;
    },
  });
  return {
    data,
    isLoading,
    error,
  };
};