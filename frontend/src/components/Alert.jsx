const Alert = ({ type = 'info', message, onClose }) => {
  const typeClasses = {
    success: 'bg-green-50 border-green-200 text-green-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800'
  };

  if (!message) return null;

  return (
    <div className={`${typeClasses[type]} border rounded-lg p-4 mb-4 flex justify-between items-start`}>
      <p className="flex-1">{message}</p>
      {onClose && (
        <button onClick={onClose} className="ml-4 text-xl leading-none hover:opacity-70">
          ×
        </button>
      )}
    </div>
  );
};

export default Alert;
