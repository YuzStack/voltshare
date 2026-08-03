export const ESP32_BASE_URL = 'http://pzem-monitor.local';

export const HARDWARE_ENDPOINTS = {
  telemetry: `${ESP32_BASE_URL}/data`,
};

export const USE_MOCK_HARDWARE = false;

// Hardcoded array for our 2-flat UI layout node navigation
export const FLAT_NODES = [
  { id: '0', flat_name: 'Flat 1' },
  { id: '1', flat_name: 'Flat 2' },
];
