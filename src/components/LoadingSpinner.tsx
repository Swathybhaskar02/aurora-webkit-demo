import React from "react";
import "../styles/components/loading-spinner.css";

export interface LoadingSpinnerProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  className?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = "1em",
  className = "",
  ...props
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`spinner-base ${className}`}
      role="status"
      aria-label="Loading"
      {...props}
    >
      <circle cx="12" cy="12" r="10" className="spinner-track" />
      <path d="M12 2v4" className="spinner-head" />
      <path d="M12 18v4" className="spinner-head" />
      <path d="M4.93 4.93l2.83 2.83" className="spinner-head" />
      <path d="M16.24 16.24l2.83 2.83" className="spinner-head" />
      <path d="M2 12h4" className="spinner-head" />
      <path d="M18 12h4" className="spinner-head" />
      <path d="M4.93 19.07l2.83-2.83" className="spinner-head" />
      <path d="M16.24 7.76l2.83-2.83" className="spinner-head" />
    </svg>
  );
};
