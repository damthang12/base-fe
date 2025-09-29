import { useMutation } from '@tanstack/react-query';
import { zeroAddress } from 'viem';

import config from '@/config';
import { useAuth } from '@/hooks/useAuth';

type SubmitPayload = {
  surveyId: string;
  answers: string[];
};

export function useSubmitSurvey() {
  const { token } = useAuth();

  return useMutation({
    mutationKey: ['submit-survey'],
    mutationFn: async ({
      surveyId,
      answers,
    }: SubmitPayload): Promise<SurveyResult> => {
      const res = await fetch(
        new URL('/api/v1/answers/submit', config.API_BASE_URL).toString(),
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            id: surveyId,
            answers,
          }),
        }
      );

      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        const detail =
          typeof json === 'object' ? JSON.stringify(json) : String(json);
        throw new Error(`Submit failed ${res.status}: ${detail}`);
      }
      const submitResult: SurveyResult = {
        httpCode: json.http_code,
        msg: json.msg,
        data: {
          result: json.data?.result || '',
          reward: json.data?.reward || '0',
          signData: json.data?.sign_data || '',
          referrer: json.data?.ref_wallet || zeroAddress,
          refAmount: json.data?.ref_amount || '0',
        },
        requestId: json.request_id,
      };
      console.log(submitResult);

      return submitResult;
    },
  });
}
