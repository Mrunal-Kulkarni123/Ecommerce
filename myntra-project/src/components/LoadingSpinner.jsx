function LoadingSpinner() {
  return (
    <center className="loading-spinner">
      <div
        className="spinner-border"
        style={{ width: "5rem", height: "5rem", margin: "100px  0px " }}
        role="status"
      >
        <span className="visually-hidden">Loading...</span>
      </div>
    </center>
  );
}
export default LoadingSpinner;
