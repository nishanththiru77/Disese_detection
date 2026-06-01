import { useState, useEffect } from 'react';

export default function Toast({ message, type = 'info', onClose, duration = 5000 }) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const bgColor = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
    warning: 'bg-yellow-500',
  }[type] || 'bg-blue-500';

  const icon = {
    success: '✓',
    error: '✕',
    info: 'ℹ',
    warning: '!',
  }[type] || 'ℹ';

  return (
    <div className={`${bgColor} text-white px-6 py-4 rounded-lg shadow-lg flex items-center gap-3 animate-pulse`}>
      <span className="font-bold text-lg">{icon}</span>
      <span>{message}</span>
    </div>
  );
}
