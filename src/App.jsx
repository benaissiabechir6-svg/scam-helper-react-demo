import FaceSeekWidget from "./FaceSeekWidget.jsx";

const REF = import.meta.env.VITE_FACESEEK_REF || "YOURCODE";

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem", font: "16px/1.6 system-ui" }}>
      <h1>Help someone check a suspicious profile</h1>
      <p>A helper's page for sitting with a victim and checking a photo together.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Be gentle; victims are often embarrassed.</small></p>
    </main>
  );
}
