import { useState } from "react";
import "./App.css";

function App() {
  // Task 1: Login Message
  const isLoggedIn = true;

  // Task 2: Online Status
  const isOnline = true;

  // Task 3: Age Eligibility
  const age = 20;

  // Task 4: Product Availability
  const inStock = true;

  // Task 5: Course Access
  const hasAccess = true;

  // Task 6: Theme Message
  const isDarkMode = false;

  // Task 7: Student Result
  const marks = 75;

  // Task 8: Button Toggle Content
  const [showParagraph, setShowParagraph] = useState(false);

  // Task 9: API Loading Screen
  const [loading, setLoading] = useState(true);

  // Task 10: Dashboard Access
  const role = "admin";

  return (
    <div className="container">

      <h1>Conditional Rendering Tasks</h1>

      {/* ================= TASK 1 ================= */}
      <section className="task">
        <h2>Task 1: Login Message</h2>

        {isLoggedIn ? (
          <p className="success">Welcome</p>
        ) : (
          <p className="error">Please login</p>
        )}
      </section>


      {/* ================= TASK 2 ================= */}
      <section className="task">
        <h2>Task 2: Online Status</h2>

        {isOnline ? (
          <p className="success">Online</p>
        ) : (
          <p className="error">Offline</p>
        )}
      </section>


      {/* ================= TASK 3 ================= */}
      <section className="task">
        <h2>Task 3: Age Eligibility</h2>

        {age >= 18 ? (
          <p className="success">Eligible</p>
        ) : (
          <p className="error">Not Eligible</p>
        )}
      </section>


      {/* ================= TASK 4 ================= */}
      <section className="task">
        <h2>Task 4: Product Availability</h2>

        {inStock ? (
          <p className="success">In Stock</p>
        ) : (
          <p className="error">Out of Stock</p>
        )}
      </section>


      {/* ================= TASK 5 ================= */}
      <section className="task">
        <h2>Task 5: Course Access</h2>

        {hasAccess ? (
          <p className="success">Access Granted</p>
        ) : (
          <p className="error">Access Denied</p>
        )}
      </section>


      {/* ================= TASK 6 ================= */}
      <section className="task">
        <h2>Task 6: Theme Message</h2>

        {isDarkMode ? (
          <p className="dark">Dark Mode</p>
        ) : (
          <p className="light">Light Mode</p>
        )}
      </section>


      {/* ================= TASK 7 ================= */}
      <section className="task">
        <h2>Task 7: Student Result</h2>

        {marks >= 40 ? (
          <p className="success">Pass</p>
        ) : (
          <p className="error">Fail</p>
        )}
      </section>


      {/* ================= TASK 8 ================= */}
      <section className="task">
        <h2>Task 8: Button Toggle Content</h2>

        <button
          onClick={() => setShowParagraph(!showParagraph)}
        >
          {showParagraph ? "Hide Paragraph" : "Show Paragraph"}
        </button>

        {showParagraph && (
          <p className="paragraph">
            This paragraph can be shown or hidden using the button.
          </p>
        )}
      </section>


      {/* ================= TASK 9 ================= */}
      <section className="task">
        <h2>Task 9: API Loading Screen</h2>

        {loading ? (
          <>
            <p className="loading">Loading...</p>

            <button onClick={() => setLoading(false)}>
              Load Data
            </button>
          </>
        ) : (
          <p className="success">Data Loaded</p>
        )}
      </section>


      {/* ================= TASK 10 ================= */}
      <section className="task">
        <h2>Task 10: Dashboard Access</h2>

        {role === "admin" ? (
          <p className="success">Admin Dashboard</p>
        ) : (
          <p className="user">User Dashboard</p>
        )}
      </section>

    </div>
  );
}

export default App;