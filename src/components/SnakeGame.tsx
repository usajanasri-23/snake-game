import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useInterval } from '../hooks/useInterval';

const GRID_SIZE = 20;
const CANVAS_SIZE = 400;
const INITIAL_SNAKE = [[10, 10], [10, 11], [10, 12]];
const INITIAL_FOOD = [5, 5];
const INITIAL_DIR = [0, -1];
const SPEED = 150;

export const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState(INITIAL_FOOD);
  const [dir, setDir] = useState(INITIAL_DIR);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('neon_snake_high_score');
    if (saved) setHighScore(parseInt(saved, 10));
  }, []);

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('neon_snake_high_score', score.toString());
    }
  }, [score, highScore]);

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    const newSnake = [...snake];
    const head = [newSnake[0][0] + dir[0], newSnake[0][1] + dir[1]];

    // Wall collision
    if (head[0] < 0 || head[0] >= GRID_SIZE || head[1] < 0 || head[1] >= GRID_SIZE) {
      setGameOver(true);
      return;
    }

    // Body collision
    for (const segment of newSnake) {
      if (head[0] === segment[0] && head[1] === segment[1]) {
        setGameOver(true);
        return;
      }
    }

    newSnake.unshift(head);

    // Food collision
    if (head[0] === food[0] && head[1] === food[1]) {
      setScore(s => s + 10);
      setFood([
        Math.floor(Math.random() * GRID_SIZE),
        Math.floor(Math.random() * GRID_SIZE)
      ]);
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
  }, [snake, dir, food, gameOver, isPaused]);

  useInterval(moveSnake, SPEED);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (dir[1] !== 1) setDir([0, -1]); break;
        case 'ArrowDown': if (dir[1] !== -1) setDir([0, 1]); break;
        case 'ArrowLeft': if (dir[0] !== 1) setDir([-1, 0]); break;
        case 'ArrowRight': if (dir[0] !== -1) setDir([1, 0]); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dir]);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Grid (subtle)
    ctx.strokeStyle = '#111';
    for (let i = 0; i < GRID_SIZE; i++) {
      ctx.beginPath();ctx.moveTo(i * 20, 0);ctx.lineTo(i * 20, CANVAS_SIZE);ctx.stroke();
      ctx.beginPath();ctx.moveTo(0, i * 20);ctx.lineTo(CANVAS_SIZE, i * 20);ctx.stroke();
    }

    // Snake
    snake.forEach(([x, y], i) => {
      ctx.fillStyle = i === 0 ? '#00ffff' : '#06b6d4';
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#06b6d4';
      ctx.fillRect(x * 20, y * 20, 18, 18);
    });

    // Food
    ctx.fillStyle = '#ff00ff';
    ctx.shadowColor = '#ff00ff';
    ctx.fillRect(food[0] * 20, food[1] * 20, 18, 18);

    if (gameOver) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
      ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
      ctx.fillStyle = '#ff00ff';
      ctx.font = '30px "JetBrains Mono"';
      ctx.textAlign = 'center';
      ctx.fillText('STSTEM_FAIL', CANVAS_SIZE / 2, CANVAS_SIZE / 2);
      ctx.font = '16px "JetBrains Mono"';
      ctx.fillText('PRESS SPACE TO REBOOT', CANVAS_SIZE / 2, CANVAS_SIZE / 2 + 40);
    }

    if (isPaused && !gameOver) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
      ctx.fillStyle = '#00ffff';
      ctx.font = '24px "JetBrains Mono"';
      ctx.textAlign = 'center';
      ctx.fillText('SYSTEM_IDLE', CANVAS_SIZE / 2, CANVAS_SIZE / 2);
    }
  }, [snake, food, gameOver, isPaused]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setFood(INITIAL_FOOD);
    setDir(INITIAL_DIR);
    setGameOver(false);
    setScore(0);
    setIsPaused(false);
  };

  useEffect(() => {
    if (gameOver) {
        const handleSpace = (e: KeyboardEvent) => {
            if (e.key === ' ') resetGame();
        };
        window.addEventListener('keydown', handleSpace);
        return () => window.removeEventListener('keydown', handleSpace);
    }
  }, [gameOver]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="glitch-border p-1 bg-black">
        <canvas
          ref={canvasRef}
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          className="block bg-black"
          id="snake-canvas"
        />
      </div>
      <div className="flex justify-between w-full px-4 text-xs tracking-widest opacity-80">
        <div id="game-status">MODE: {gameOver ? 'DEAD' : isPaused ? 'IDLE' : 'ACTIVE'}</div>
        <div id="game-scores" className="flex gap-4">
           <div id="game-high-score" className="text-magenta-500">HI_VAL: {highScore.toString().padStart(5, '0')}</div>
           <div id="game-score">SCORE_VAL: {score.toString().padStart(5, '0')}</div>
        </div>
      </div>
    </div>
  );
};
