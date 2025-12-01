import { Link } from "react-router-dom";
function HrDashBoard() {
  return (
  <>
      <h1>Welcome, HR!</h1>
    <Link to="/hr/my-bookings">📋 View My Bookings</Link><br/>
    <Link to="/hr/book-cab">Book a cab/van</Link>

  </>
  );
}
export default HrDashBoard;
