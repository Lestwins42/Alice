 const hexCode = document.getElementById("hexCode");
    const rgbCode = document.getElementById("rgbCode");
    const colorBox = document.getElementById("colorBox");

    // normal color
    const defaultHex = "#731311";
    const defaultRgb = "rgb(115, 19, 17)";

    function generateColor() {
      const r = Math.floor(Math.random() * 256);
      const g = Math.floor(Math.random() * 256);
      const b = Math.floor(Math.random() * 256);

      const hex = "#" + 
        r.toString(16).padStart(2, '0') +
        g.toString(16).padStart(2, '0') +
        b.toString(16).padStart(2, '0');

      hexCode.textContent = hex;
      rgbCode.textContent = `rgb(${r}, ${g}, ${b})`;
      colorBox.style.background = hex;
    };

    function resetColor() {
      hexCode.textContent = defaultHex;
      rgbCode.textContent = defaultRgb;
      colorBox.style.background = defaultHex;
    };