import { useMutation } from "@tanstack/react-query";

import config from "@/config";
import { useAuth } from "@/hooks/useAuth";

export const useUpdateReferee = () => {
  const { token } = useAuth();
  const { mutateAsync: updateReferee, isPending, error } = useMutation({
    mutationFn: async (ref_code: string) => {
      const res = await fetch(`${config.API_BASE_URL}/api/v1/refs/code`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          ref_code,
        }),
      });

      const rsJson = await res.json();
      return rsJson;
    },
  });

  return {
    updateReferee,
    isPending,
    error
  };
};