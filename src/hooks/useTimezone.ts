import { useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';

export const useTimezone = () => {
  const { setCurrentTime } = useAppStore();

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(new Date());
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, [setCurrentTime]);
};
