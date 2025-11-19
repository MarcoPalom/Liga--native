import { useState, useCallback } from 'react';
import { router } from 'expo-router';
import { LandingStats } from '@/types/sport';

interface UseLandingControllerReturn {
  stats: LandingStats;
  isLoading: boolean;
  errorMessage: string | null;
  clearError: () => void;
  navigateToLogin: () => void;
  navigateToRegister: () => void;
  navigateToRegisterTournament: () => void;
}

export function useLandingController(): UseLandingControllerReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  
  const [stats] = useState<LandingStats>({
    activeTournaments: 0,
    registeredTeams: 0,
    scheduledMatches: 0,
  });

  const clearError = useCallback(() => {
    setErrorMessage(null);
  }, []);

  const navigateToLogin = useCallback(() => {
    router.push('/login');
  }, []);

  const navigateToRegister = useCallback(() => {
    router.push('/register');
  }, []);

  const navigateToRegisterTournament = useCallback(() => {
    router.push('/register-tournament');
  }, []);

  return {
    stats,
    isLoading,
    errorMessage,
    clearError,
    navigateToLogin,
    navigateToRegister,
    navigateToRegisterTournament,
  };
}

