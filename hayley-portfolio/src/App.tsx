function App() {
  return (
    <main style={{ padding: "60px" }}>
      <span
        style={{
          fontFamily: "var(--font-mono)",
          color: "var(--hero-title)",
        }}
      >
        Personal Portfolio
      </span>

      <h1
      style={{
        fontSize: 'clamp(48px, 8vw, 100px)',
        marginBottom: '0px',
      }}
      >
        Hayley Busuttil
      </h1>

      <p
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: "36px",
          color: "var(--hero-title)",
        }}
      >
        Creative Computing and Frontend Developer
      </p>
    </main>
  );
}

export default App;
