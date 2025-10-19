export default function AboutPage() {
  return (
    <div className="container">
      <h1>About</h1>
      <p>
        {/* Replace these values with your own details. The assignment requires
        your name and student number to be displayed here. */}
        <strong>Name:</strong> Arth Patel
      </p>
      <p>
        <strong>Student Number:</strong> 21134265
      </p>
      <p>
        Please watch the video below for a short demonstration on how to use
        this website. 
      </p>
      <video controls width="640">
        <source src="/video/tutorial.mp4" type="video/mp4" />
        Your browser does not support the video element.
      </video>
    </div>
  );
}