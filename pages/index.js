import { useRef, useState, useCallback, useEffect } from 'react'

export default function Home() {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const xPosRef = useRef(0);
  const colorRef = useRef({ r: 255, g: 255, b: 255 });
  const secondaryColorRef = useRef({ r: 100, g: 150, b: 255 });

  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(5);
  const [strokeWeight, setStrokeWeight] = useState(10);
  const [secondaryStrokeWeight, setSecondaryStrokeWeight] = useState(30);
  const [fadeAmount, setFadeAmount] = useState(5);
  const [fadeMode, setFadeMode] = useState('black');
  const [randomColors, setRandomColors] = useState(true);
  const [showSecondaryStroke, setShowSecondaryStroke] = useState(true);
  const [secondaryOpacity, setSecondaryOpacity] = useState(30);
  const [blendMode, setBlendMode] = useState('source-over');
  const [rotationSpeed, setRotationSpeed] = useState(0);
  const [pulseEffect, setPulseEffect] = useState(false);
  const [lineStyle, setLineStyle] = useState('solid');
  const [mirrorEffect, setMirrorEffect] = useState(true);
  const [showControls, setShowControls] = useState(true);

  const rotationRef = useRef(0);
  const pulseRef = useRef(0);

  const drawFrame = useCallback((ctx, width, height) => {
    // Fade effect with different modes
    if (fadeMode === 'black') {
      ctx.fillStyle = `rgba(0, 0, 0, ${fadeAmount / 100})`;
    } else if (fadeMode === 'white') {
      ctx.fillStyle = `rgba(255, 255, 255, ${fadeAmount / 100})`;
    } else if (fadeMode === 'color') {
      ctx.fillStyle = `rgba(${colorRef.current.r}, ${colorRef.current.g}, ${colorRef.current.b}, ${fadeAmount / 200})`;
    }
    ctx.fillRect(0, 0, width, height);

    // Apply rotation
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.rotate(rotationRef.current * Math.PI / 180);
    ctx.translate(-width / 2, -height / 2);

    // Apply blend mode
    ctx.globalCompositeOperation = blendMode;

    // Pulse effect
    const pulseScale = pulseEffect ? 1 + Math.sin(pulseRef.current) * 0.3 : 1;
    const currentStrokeWeight = strokeWeight * pulseScale;
    const currentSecondaryStrokeWeight = secondaryStrokeWeight * pulseScale;

    // Line dash pattern
    if (lineStyle === 'dashed') {
      ctx.setLineDash([20, 10]);
    } else if (lineStyle === 'dotted') {
      ctx.setLineDash([5, 15]);
    } else {
      ctx.setLineDash([]);
    }

    // Draw secondary (wider, softer) stroke first
    if (showSecondaryStroke) {
      ctx.strokeStyle = `rgba(${secondaryColorRef.current.r}, ${secondaryColorRef.current.g}, ${secondaryColorRef.current.b}, ${secondaryOpacity / 100})`;
      ctx.lineWidth = currentSecondaryStrokeWeight;
      ctx.lineCap = 'round';

      ctx.beginPath();
      ctx.moveTo(xPosRef.current, 0);
      ctx.lineTo(width / 2, height);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(width - xPosRef.current, 0);
      ctx.lineTo(width / 2, height);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(xPosRef.current, height);
      ctx.lineTo(width / 2, 0);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(width - xPosRef.current, height);
      ctx.lineTo(width / 2, 0);
      ctx.stroke();

      if (mirrorEffect) {
        ctx.beginPath();
        ctx.moveTo(0, xPosRef.current);
        ctx.lineTo(width, height / 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, height - xPosRef.current);
        ctx.lineTo(width, height / 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(width, xPosRef.current);
        ctx.lineTo(0, height / 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(width, height - xPosRef.current);
        ctx.lineTo(0, height / 2);
        ctx.stroke();
      }
    }

    // Draw primary stroke
    ctx.strokeStyle = `rgb(${colorRef.current.r}, ${colorRef.current.g}, ${colorRef.current.b})`;
    ctx.lineWidth = currentStrokeWeight;
    ctx.lineCap = 'round';

    ctx.beginPath();
    ctx.moveTo(xPosRef.current, 0);
    ctx.lineTo(width / 2, height);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(width - xPosRef.current, 0);
    ctx.lineTo(width / 2, height);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(xPosRef.current, height);
    ctx.lineTo(width / 2, 0);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(width - xPosRef.current, height);
    ctx.lineTo(width / 2, 0);
    ctx.stroke();

    if (mirrorEffect) {
      ctx.beginPath();
      ctx.moveTo(0, xPosRef.current);
      ctx.lineTo(width, height / 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, height - xPosRef.current);
      ctx.lineTo(width, height / 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(width, xPosRef.current);
      ctx.lineTo(0, height / 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(width, height - xPosRef.current);
      ctx.lineTo(0, height / 2);
      ctx.stroke();
    }

    ctx.restore();

    xPosRef.current += speed;
    rotationRef.current += rotationSpeed;
    pulseRef.current += 0.05;

    if (xPosRef.current > width) {
      xPosRef.current = 0;
      if (randomColors) {
        colorRef.current = {
          r: Math.random() * 255,
          g: Math.random() * 255,
          b: Math.random() * 255
        };
        secondaryColorRef.current = {
          r: Math.random() * 255,
          g: Math.random() * 255,
          b: Math.random() * 255
        };
      }
    }
  }, [speed, strokeWeight, secondaryStrokeWeight, fadeAmount, fadeMode, randomColors, showSecondaryStroke, secondaryOpacity, blendMode, rotationSpeed, pulseEffect, lineStyle, mirrorEffect]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    ctx.fillStyle = 'rgb(0, 0, 0)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const draw = () => {
      const width = canvas.width;
      const height = canvas.height;

      drawFrame(ctx, width, height);
      animationRef.current = requestAnimationFrame(draw);
    };

    if (isPlaying) {
      draw();
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying, drawFrame]);

  const handleReset = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'rgb(0, 0, 0)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    xPosRef.current = 0;
    rotationRef.current = 0;
    pulseRef.current = 0;
    colorRef.current = { r: 255, g: 255, b: 255 };
    secondaryColorRef.current = { r: 100, g: 150, b: 255 };
  };

  const handleExport = () => {
    const canvas = canvasRef.current;
    const link = document.createElement('a');
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
    link.download = `prism-${timestamp}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleColorChange = (e) => {
    const hex = e.target.value;
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    colorRef.current = { r, g, b };
  };

  const handleSecondaryColorChange = (e) => {
    const hex = e.target.value;
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    secondaryColorRef.current = { r, g, b };
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full"
      />

      {/* Minimized controls button */}
      {!showControls && (
        <button
          onClick={() => setShowControls(true)}
          className="absolute top-6 left-6 bg-black border border-white px-4 py-2 text-white text-sm font-mono hover:bg-white hover:text-black transition-colors"
        >
          CONTROLS
        </button>
      )}

      {/* Full controls panel */}
      {showControls && (
        <div className="absolute top-6 left-6 bg-black border border-white text-white w-64 font-mono text-xs">
          {/* Header */}
          <div className="border-b border-white p-3 flex items-center justify-between">
            <div className="font-bold">PRISM GENERATOR</div>
            <button
              onClick={() => setShowControls(false)}
              className="hover:bg-white hover:text-black px-2 transition-colors"
            >
              ×
            </button>
          </div>

          <div className="max-h-screen overflow-y-auto">
            {/* Playback Section */}
            <div className="p-3 border-b border-white">
              <div className="mb-2 font-bold">PLAYBACK</div>
              <div className="flex gap-2 mb-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="flex-1 border border-white px-3 py-1.5 hover:bg-white hover:text-black transition-colors"
                >
                  {isPlaying ? 'PAUSE' : 'PLAY'}
                </button>
                <button
                  onClick={handleReset}
                  className="flex-1 border border-white px-3 py-1.5 hover:bg-white hover:text-black transition-colors"
                >
                  RESET
                </button>
              </div>
              <button
                onClick={handleExport}
                className="w-full border border-white px-3 py-1.5 hover:bg-white hover:text-black transition-colors"
              >
                EXPORT PNG
              </button>
            </div>

            {/* Animation Section */}
            <div className="p-3 border-b border-white">
              <div className="mb-3 font-bold">ANIMATION</div>

              <div className="mb-3">
                <div className="flex justify-between mb-1">
                  <span>Speed</span>
                  <span>{speed}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                  className="w-full h-1 bg-white appearance-none cursor-pointer"
                />
              </div>

              <div className="mb-3">
                <div className="flex justify-between mb-1">
                  <span>Rotation</span>
                  <span>{rotationSpeed}</span>
                </div>
                <input
                  type="range"
                  min="-5"
                  max="5"
                  step="0.1"
                  value={rotationSpeed}
                  onChange={(e) => setRotationSpeed(Number(e.target.value))}
                  className="w-full h-1 bg-white appearance-none cursor-pointer"
                />
              </div>

              <label className="flex items-center justify-between cursor-pointer">
                <span>Pulse Effect</span>
                <input
                  type="checkbox"
                  checked={pulseEffect}
                  onChange={(e) => setPulseEffect(e.target.checked)}
                  className="w-4 h-4 border border-white appearance-none checked:bg-white cursor-pointer"
                />
              </label>
            </div>

            {/* Stroke Section */}
            <div className="p-3 border-b border-white">
              <div className="mb-3 font-bold">STROKE</div>

              <div className="mb-3">
                <div className="flex justify-between mb-1">
                  <span>Primary Weight</span>
                  <span>{strokeWeight}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="30"
                  value={strokeWeight}
                  onChange={(e) => setStrokeWeight(Number(e.target.value))}
                  className="w-full h-1 bg-white appearance-none cursor-pointer"
                />
              </div>

              <div className="mb-3">
                <div className="mb-1">Line Style</div>
                <select
                  value={lineStyle}
                  onChange={(e) => setLineStyle(e.target.value)}
                  className="w-full bg-black border border-white px-2 py-1 text-white"
                >
                  <option value="solid">Solid</option>
                  <option value="dashed">Dashed</option>
                  <option value="dotted">Dotted</option>
                </select>
              </div>

              <label className="flex items-center justify-between cursor-pointer mb-3">
                <span>Secondary Light</span>
                <input
                  type="checkbox"
                  checked={showSecondaryStroke}
                  onChange={(e) => setShowSecondaryStroke(e.target.checked)}
                  className="w-4 h-4 border border-white appearance-none checked:bg-white cursor-pointer"
                />
              </label>

              {showSecondaryStroke && (
                <>
                  <div className="mb-3">
                    <div className="flex justify-between mb-1">
                      <span>Secondary Weight</span>
                      <span>{secondaryStrokeWeight}</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={secondaryStrokeWeight}
                      onChange={(e) => setSecondaryStrokeWeight(Number(e.target.value))}
                      className="w-full h-1 bg-white appearance-none cursor-pointer"
                    />
                  </div>

                  <div className="mb-3">
                    <div className="flex justify-between mb-1">
                      <span>Secondary Opacity</span>
                      <span>{secondaryOpacity}%</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="100"
                      value={secondaryOpacity}
                      onChange={(e) => setSecondaryOpacity(Number(e.target.value))}
                      className="w-full h-1 bg-white appearance-none cursor-pointer"
                    />
                  </div>
                </>
              )}

              <label className="flex items-center justify-between cursor-pointer">
                <span>8-Ray Mirror</span>
                <input
                  type="checkbox"
                  checked={mirrorEffect}
                  onChange={(e) => setMirrorEffect(e.target.checked)}
                  className="w-4 h-4 border border-white appearance-none checked:bg-white cursor-pointer"
                />
              </label>
            </div>

            {/* Fade Section */}
            <div className="p-3 border-b border-white">
              <div className="mb-3 font-bold">FADE</div>

              <div className="mb-3">
                <div className="flex justify-between mb-1">
                  <span>Amount</span>
                  <span>{fadeAmount}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="50"
                  value={fadeAmount}
                  onChange={(e) => setFadeAmount(Number(e.target.value))}
                  className="w-full h-1 bg-white appearance-none cursor-pointer"
                />
              </div>

              <div className="mb-3">
                <div className="mb-1">Mode</div>
                <select
                  value={fadeMode}
                  onChange={(e) => setFadeMode(e.target.value)}
                  className="w-full bg-black border border-white px-2 py-1 text-white"
                >
                  <option value="black">Black</option>
                  <option value="white">White</option>
                  <option value="color">Color</option>
                </select>
              </div>
            </div>

            {/* Blend Section */}
            <div className="p-3 border-b border-white">
              <div className="mb-3 font-bold">BLEND</div>
              <select
                value={blendMode}
                onChange={(e) => setBlendMode(e.target.value)}
                className="w-full bg-black border border-white px-2 py-1 text-white"
              >
                <option value="source-over">Normal</option>
                <option value="lighter">Lighter</option>
                <option value="screen">Screen</option>
                <option value="overlay">Overlay</option>
                <option value="multiply">Multiply</option>
                <option value="difference">Difference</option>
                <option value="exclusion">Exclusion</option>
                <option value="color-dodge">Color Dodge</option>
              </select>
            </div>

            {/* Color Section */}
            <div className="p-3">
              <div className="mb-3 font-bold">COLOR</div>

              <label className="flex items-center justify-between cursor-pointer mb-3">
                <span>Random Colors</span>
                <input
                  type="checkbox"
                  checked={randomColors}
                  onChange={(e) => setRandomColors(e.target.checked)}
                  className="w-4 h-4 border border-white appearance-none checked:bg-white cursor-pointer"
                />
              </label>

              {!randomColors && (
                <>
                  <div className="mb-3">
                    <div className="mb-1">Primary</div>
                    <input
                      type="color"
                      onChange={handleColorChange}
                      defaultValue="#ffffff"
                      className="w-full h-8 border border-white cursor-pointer bg-black"
                    />
                  </div>

                  {showSecondaryStroke && (
                    <div>
                      <div className="mb-1">Secondary</div>
                      <input
                        type="color"
                        onChange={handleSecondaryColorChange}
                        defaultValue="#6496ff"
                        className="w-full h-8 border border-white cursor-pointer bg-black"
                      />
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
