import { Stack } from 'react-bootstrap';
import { useEffect } from 'react';
function GuideComponent() {
      useEffect(() => {
        document.body.style.overflow = "auto"; // abilita scroll pagina
      }, []);
  return (
    <Stack
      gap={4}
      className="align-items-justify justify-content-center text-light guide"
    >
      <div className="p-2">
        <h1>
          🏁 You start with 3 random cards showing horrible situations and
          their misery levels.
        </h1>
      </div>
      <div className="p-2">
        <h1>
          🆕 Each round, you see a new situation (title + image) without its
          misery level.
        </h1>
      </div>
      <div className="p-2">
        <h1>
          ❓ Your task is to guess where this new situation ranks among your
          cards based on its level of misery.
        </h1>
      </div>
      <div className="p-2">
        <h1>⏳ You have 30 seconds to decide.</h1>
      </div>
      <div className="p-2">
        <h1>
          ✅ If you guess right, you win the card and see its misery level.
        </h1>
      </div>
      <div className="p-2">
        <h1>
          ❌ If wrong or time runs out, you lose the card, and it won’t show
          again.
        </h1>
      </div>
      <div className="p-2">
        <h1>🛑The game ends when:</h1>
        <ul>
          <li className='largeText'>you collect 6 cards (you win 🏆)</li>
          <li className='largeText'>make 3 wrong guesses (you lose 😔).</li>
        </ul>
      </div>
    </Stack>
  );
}
export default GuideComponent;
