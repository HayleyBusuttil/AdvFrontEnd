import ThemeProvider from "./components/ThemeProvider/ThemeProvider";
import ThemeToggle from "./components/ThemeToggle/ThemeToggle";

function App() {
  return (
    <ThemeProvider>
      <main style={{ padding: "60px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              color: "var(--hero-title)",
            }}
          >
            PERSONAL PORTFOLIO / 2026
          </span>

          <ThemeToggle />
        </div>

        <h1
          style={{
            fontSize: "clamp(48px, 8vw, 100px)",
            marginBottom: "0",
          }}
        >
          Hayley Busuttil.
        </h1>

        <p
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "36px",
            color: "var(--hero-title)",
          }}
        >
          Creative Computing & Front-End Development
        </p>

        <div
          style={{
            background: "var(--surface)",
            border: "1px solid var(--line)",
            borderRadius: "16px",
            padding: "30px",
            marginTop: "40px",
            transition: "background var(--transition-theme)",
          }}
        >
          Theme testing component
        </div>
      </main>
    </ThemeProvider>
  );
}

export default App;
