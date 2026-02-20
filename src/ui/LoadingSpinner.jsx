import "../index.css";

function LoadingSpinner({ size = 60, color = "#4F46E5" }) {
  return (
    <div
      className="spinner"
      style={{
        width: size,
        height: size,
        borderColor: `${color} transparent transparent transparent`,
        marginBottom: "7rem",
      }}
    />
  );
}

export default LoadingSpinner;
