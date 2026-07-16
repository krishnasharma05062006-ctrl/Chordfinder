import React, { useState } from "react";
import "./App.css";

const chords = {
  "C": ["x", "3", "2", "0", "1", "0"],
  "G": ["3", "2", "0", "0", "3", "3"],
  "Am": ["x", "0", "2", "2", "1", "0"],
  "F": ["1", "1", "2", "2", "1", "1"],
  "D": ["x", "x", "0", "2", "3", "2"],
  "Em": ["0", "2", "2", "0", "0", "0"]
};

const notes = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

function transposeChord(chord, steps) {
  let root = chord.replace(/m|7|sus/g, "");
  let suffix = chord.replace(root, "");
  let index = notes.indexOf(root);
  if (index === -1) return chord;
  let newIndex = (index + steps + 12) % 12;
  return notes[newIndex] + suffix;
}

function ChordDiagram({ chord, frets }) {
  return (
    <div className="chord-box">
      <h3>{chord}</h3>
      <div className="fretboard">
        {frets.map((f, i) => <div key={i}>{f}</div>)}
      </div>
    </div>
  );
}

export default function App() {
  const [search, setSearch] = useState("");
  const [capo, setCapo] = useState(0);

  const filtered = Object.keys(chords).filter(c => 
    c.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>🎸 ChordFinder</h1>
      <p>Song ka chord + Capo lagao</p>
      
      <input 
        type="text" 
        placeholder="Chord search karo: C, G, Am..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="capo">
        <label>Capo: {capo}</label>
        <input type="range" min="0" max="12" value={capo} onChange={(e)=>setCapo(Number(e.target.value))} />
      </div>

      <div className="chord-grid">
        {filtered.map(chord => {
          const newChord = transposeChord(chord, capo);
          return <ChordDiagram key={chord} chord={newChord} frets={chords[chord]} />
        })}
      </div>
    </div>
  );
}