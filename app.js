document.getElementById("upload").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const resultDiv = document.getElementById("result");
  resultDiv.innerText = "OCR中...";

  const { data: { text } } = await Tesseract.recognize(file, 'eng');

  // コードっぽい文字だけ抽出（例: C, Am, F#m7 など）
  const chordRegex = /\b[A-G](#|b)?(m|maj7|7|sus4|dim|aug|m7)?\b/g;
  const chords = text.match(chordRegex);

  resultDiv.innerHTML = chords ? chords.join(", ") : "コードを検出できませんでした";
});