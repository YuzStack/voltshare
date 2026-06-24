import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { toast } from 'react-hot-toast';

import { supabase } from '../../../lib/supabase';

export function useSignIn() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async ({
      email,
      password,
    }: {
      email: string;
      password: string;
    }) => {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      toast.success('Access granted. Welcome to your Control Hub.');
      navigate('/');
    },
    onError: (error: any) => {
      toast.error(`Authentication Failed: ${error.message}`);
    },
  });
}
