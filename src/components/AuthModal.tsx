import React from 'react';
import { UserProfile } from '../types';
import { AuthFormCard } from './AuthFormCard';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (user: UserProfile, token: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onAuthSuccess }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <AuthFormCard onAuthSuccess={onAuthSuccess} onClose={onClose} />
    </div>
  );
};
