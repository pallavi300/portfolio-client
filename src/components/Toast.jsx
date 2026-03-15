import { useEffect } from "react";
import {
  FiCheckCircle,
  FiXCircle,
  FiInfo,
  FiAlertTriangle,
} from "react-icons/fi";

const Toast = ({ message, type = "info", onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const icons = {
    success: <FiCheckCircle className="text-green-500" />,
    error: <FiXCircle className="text-red-500" />,
    info: <FiInfo className="text-blue-500" />,
    warning: <FiAlertTriangle className="text-yellow-500" />,
  };

  const bgColors = {
    success: "bg-green-50 dark:bg-green-900/20",
    error: "bg-red-50 dark:bg-red-900/20",
    info: "bg-blue-50 dark:bg-blue-900/20",
    warning: "bg-yellow-50 dark:bg-yellow-900/20",
  };

  return (
    <div
      className={`fixed top-20 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg ${bgColors[type]} animate-slide-down`}
    >
      <div className="text-xl">{icons[type]}</div>
      <p className="text-sm font-medium text-gray-900 dark:text-white">
        {message}
      </p>
      <button
        onClick={onClose}
        className="ml-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
      >
        ×
      </button>
    </div>
  );
};

export default Toast;
