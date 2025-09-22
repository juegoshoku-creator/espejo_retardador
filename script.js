// Elementos del DOM
const liveVideo = document.getElementById('liveVideo');
const delayedCanvas = document.getElementById('delayedCanvas');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const exitFullscreenBtn = document.getElementById('exit-fullscreen-btn');
const errorMsg = document.getElementById('errorMsg');
const loadingElement = document.querySelector('.loading');
const successMessage = document.querySelector('.success-message');
const delaySlider = document.getElementById('delaySlider');
const delayValue = document.getElementById('delayValue');
const delayDisplay = document.getElementById('delayDisplay');
const fullscreenOverlay = document.getElementById('fullscreen-overlay');
const fullscreenDelayed = document.getElementById('fullscreen-delayed');
const fullscreenDelayDisplay = document.getElementById('fullscreen-delay-display');


// Variables
let mediaStream = null;
let isRecording = false;
let delay = 2000; // 2 segundos por defecto
let frameBuffer = [];
let frameTimestamps = [];
let animationFrameId = null;
let captureCanvas = null;
let captureCtx = null;
let delayedCtx = null;
let fullscreenDelayedCtx = null;
let frameIndex = 0;
const bufferSize = 300; // Buffer para 10 segundos a 30fps
let isFullscreen = false;


// Inicialización
in