import { useContext } from 'react';
import { SessionContext } from '@/provider/SessionProvider';

/**
 * Hook to get the current session
 * @returns {SessionContext}
 */
export const useSession = () => {
  const context = useContext(SessionContext);
  return {
    ...context,
    refreshUser: context.refreshUser,
  };
};
