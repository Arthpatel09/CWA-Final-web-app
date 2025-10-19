'use client';

import React, { useState, useEffect } from 'react';
import { puzzles } from '../../lib/escapePuzzles';
import Link from 'next/link';

export default function EscapeRoomPage() {
  // Setup form state: number of minutes before the game begins
  const [setupMinutes, setSetupMinutes] = useState('5');
  // Whether the game is currently running
  const [gameStarted, setGameStarted] = useState(false);
  // Total duration selected by the user (seconds)
  const [duration, setDuration] = useState(0);
  // Remaining time in seconds
  const [remaining, setRemaining] = useState(0);
  // Per‑puzzle state including solved flag, attempt count, start time and clue visibility
  const [puzzleStates, setPuzzleStates] = useState([]);
  // Track answer inputs keyed by puzzle id
  const [inputValues, setInputValues] = useState({});
  // Index of the currently open puzzle modal, or null if none
  const [activeIndex, setActiveIndex] = useState(null);
  // Whether the user solved all puzzles before time ran out
  const [complete, setComplete] = useState(false);
  // Whether the timer reached zero before all puzzles were solved
  const [failed, setFailed] = useState(false);
  // ID of a saved session (returned from the API)
  const [savedId, setSavedId] = useState(null);
  // Message shown if saving fails
  const [saveMessage, setSaveMessage] = useState('');

  /** Start the game by initialising timers and resetting state */
  const startGame = () => {
    const mins = parseInt(setupMinutes, 10);
    if (isNaN(mins) || mins <= 0) {
      alert('Please enter a positive number of minutes.');
      return;
    }
    const secs = mins * 60;
    setDuration(secs);
    setRemaining(secs);
    // Create per‑puzzle state objects
    setPuzzleStates(
      puzzles.map(() => ({
        solved: false,
        attempts: 0,
        startTime: null,
        showClue: false,
      }))
    );
    setInputValues({});
    setActiveIndex(null);
    setComplete(false);
    setFailed(false);
    setSavedId(null);
    setSaveMessage('');
    setGameStarted(true);
  };

  /** Countdown timer effect: decrements remaining seconds every second */
  useEffect(() => {
    if (!gameStarted || complete || failed) return;
    if (remaining <= 0) {
      setFailed(true);
      setGameStarted(false);
      setActiveIndex(null);
      return;
    }
    const timer = setTimeout(() => setRemaining((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [gameStarted, remaining, complete, failed]);

  /** Open a puzzle modal. Records the start time on first open. */
  const openPuzzle = (index) => {
    setPuzzleStates((prev) => {
      const next = prev.slice();
      if (!next[index].startTime) {
        next[index].startTime = Date.now();
      }
      return next;
    });
    setActiveIndex(index);
  };

  /** Handle answer input change for the active puzzle */
  const handleInputChange = (e) => {
    if (activeIndex === null) return;
    const id = puzzles[activeIndex].id;
    const val = e.target.value;
    setInputValues((prev) => ({ ...prev, [id]: val }));
  };

  /** Submit an answer. Applies penalties or rewards based on correctness and speed. */
  const handleSubmitAnswer = () => {
    if (activeIndex === null) return;
    const puzzle = puzzles[activeIndex];
    const id = puzzle.id;
    const userAnswer = (inputValues[id] || '').trim().toLowerCase();
    const correct = userAnswer === puzzle.answer.toLowerCase();
    setPuzzleStates((prev) => {
      const next = prev.slice();
      const ps = next[activeIndex];
      if (correct) {
        // Reward for solving on first attempt within 60 seconds
        const now = Date.now();
        const elapsed = ps.startTime ? now - ps.startTime : 0;
        if (ps.attempts === 0 && elapsed <= 60000) {
          setRemaining((r) => r + 30);
        }
        ps.solved = true;
        // Reset clue visibility after solving
        ps.showClue = false;
      } else {
        // Penalise wrong answers
        setRemaining((r) => Math.max(0, r - 30));
        ps.attempts += 1;
      }
      return next;
    });
    if (correct) {
      setActiveIndex(null);
    } else {
      alert('Incorrect answer! 30 seconds deducted.');
    }
  };

  /** Reveal the clue for the active puzzle. Deducts time on first reveal. */
  const handleShowClue = () => {
    if (activeIndex === null) return;
    setPuzzleStates((prev) => {
      const next = prev.slice();
      const ps = next[activeIndex];
      if (!ps.showClue) {
        // Deduct 60 seconds the first time a clue is revealed
        setRemaining((r) => Math.max(0, r - 60));
      }
      ps.showClue = true;
      return next;
    });
  };

  /** Check completion whenever puzzleStates change */
  useEffect(() => {
    if (!gameStarted || complete) return;
    if (puzzleStates.length && puzzleStates.every((ps) => ps.solved)) {
      setComplete(true);
      setGameStarted(false);
      setActiveIndex(null);
    }
  }, [puzzleStates, gameStarted, complete]);

  /** Persist the session data to the back‑end API */
  const saveResults = async () => {
    const payload = {
      date: new Date().toISOString(),
      tasks: puzzles.map((p) => p.id),
      inputs: inputValues,
    };
    try {
      const res = await fetch('/api/outputs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        throw new Error('Server returned ' + res.status);
      }
      const data = await res.json();
      setSavedId(data.id);
      setSaveMessage('');
    } catch (err) {
      console.error(err);
      setSaveMessage('Failed to save results.');
    }
  };

  return (
    <div className="container">
      <h1>Escape Room</h1>
      {/* Setup screen */}
      {!gameStarted && !complete && !failed && (
        <div>
          <p>
            Welcome to the IT Escape Room. Select your timer and begin solving the puzzles!
          </p>
          <label>
            Minutes:
            <input
              type="number"
              min={1}
              value={setupMinutes}
              onChange={(e) => setSetupMinutes(e.target.value)}
              aria-label="Duration in minutes"
            />
          </label>
          <button
            onClick={startGame}
            aria-label="Start game"
            style={{ marginLeft: '0.5rem' }}
          >
            Start
          </button>
        </div>
      )}
      {/* Active game view */}
      {gameStarted && !complete && !failed && (
        <div>
          <p>
            Time remaining: {Math.floor(remaining / 60)}:
            {String(remaining % 60).padStart(2, '0')}
          </p>
          <div className="puzzle-grid">
            {puzzles.map((p, idx) => {
              const solved = puzzleStates[idx]?.solved;
              return (
                <div
                  key={p.id}
                  className={`puzzle-item${solved ? ' solved' : ''}`}
                  onClick={() => openPuzzle(idx)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Open puzzle ${idx + 1}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={`${p.id} image`} />
                </div>
              );
            })}
          </div>
        </div>
      )}
      {/* Modal for current puzzle */}
      {activeIndex !== null && !complete && !failed && (
        <div className="modal" role="dialog" aria-modal="true">
          <div className="modal-content">
            <h2>Puzzle {activeIndex + 1}</h2>
            <p>{puzzles[activeIndex].riddle}</p>
            <textarea
              rows={3}
              value={inputValues[puzzles[activeIndex].id] || ''}
              onChange={handleInputChange}
              style={{ width: '100%', marginTop: '0.5rem' }}
              aria-label="Your answer"
            />
            {puzzleStates[activeIndex]?.showClue && (
              <p style={{ marginTop: '0.5rem', fontStyle: 'italic', color: '#666' }}>
                Clue: {puzzles[activeIndex].clue}
              </p>
            )}
            <div
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.75rem' }}
            >
              <button onClick={handleSubmitAnswer} aria-label="Submit answer">
                Submit
              </button>
              {!puzzleStates[activeIndex]?.showClue && (
                <button onClick={handleShowClue} aria-label="Show clue">
                  Show Clue (-60s)
                </button>
              )}
              <button onClick={() => setActiveIndex(null)} aria-label="Close modal">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Failure state */}
      {failed && !complete && (
        <div>
          <h2>Time&apos;s up!</h2>
          <p>You did not escape before the clock ran out. Better luck next time.</p>
        </div>
      )}
      {/* Success state */}
      {complete && (
        <div>
          <h2>Congratulations!</h2>
          <p>
            You solved all of the puzzles and escaped with {Math.floor(remaining / 60)}:
            {String(remaining % 60).padStart(2, '0')} remaining!
          </p>
          {!savedId && (
            <button onClick={saveResults} aria-label="Save results">
              Save Results
            </button>
          )}
          {savedId && (
            <p>
              Saved! View your session at{' '}
              <Link href={`/output/${savedId}`}>/output/{savedId}</Link>
            </p>
          )}
          {saveMessage && <p>{saveMessage}</p>}
        </div>
      )}
    </div>
  );
}