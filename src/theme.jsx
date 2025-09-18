import { useEffect, useState } from "react";
function Bg() {
  const [black, setBlack] = useState(1);
  useEffect(() => {
    if (black === 1) {
      document.body.style.backgroundColor = "white";
      document.body.style.color = "black";
    } else {
      document.body.style.backgroundColor = "black";
      document.body.style.color = "red";
    }
  }, [black]);
  return (
    <div>
      <button
        style={{ backgroundColor: "red" }}
        onClick={() =>
          setBlack(
            black === 1 ? black + 1 : black - 1
          )
        }
      >
        switch theme
      </button>
    </div>
  );
}

export default Bg;
