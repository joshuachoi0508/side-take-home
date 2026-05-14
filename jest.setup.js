// Learn more: https://github.com/testing-library/jest-dom
import "@testing-library/jest-dom";

/*
  JSDOM (the environment Jest uses for browser-like tests) does not implement window.matchMedia, 
  but the listings page calls it in a useEffect to detect narrow viewports, 
  so tests crashed with “matchMedia is not a function.” 
  
  The mock in jest.setup.js provides a minimal matchMedia implementation so that code runs during 
  tests without errors and the suite can assert on the rest of the UI.
*/
Object.defineProperty(window, "matchMedia", {
  writable: true,
  configurable: true,
  value: jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});
