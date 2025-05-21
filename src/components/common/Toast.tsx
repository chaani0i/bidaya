/* eslint-disable react/prop-types */
import { toast } from "react-hot-toast";

interface ToastProps {
  type: "success" | "error";
  message: string;
  duration?: number;
}

const Toast: React.FC<ToastProps> = ({ type, message, duration = 3000 }) => {
  const options = {
    duration,
    style: {
      background: type === "success" ? "#4CAF50" : "#F44336",
      color: "#fff",
    },
  };

  if (type === "success") {
    toast.success(message, options);
  } else if (type === "error") {
    toast.error(message, options);
  }

  return null;
};

export default Toast;
