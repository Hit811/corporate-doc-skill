const { BorderStyle } = require('docx');

module.exports = {
  corporate: {
    colors: {
      primary: "1A3C6E",
      secondary: "2E6DA4",
      accent: "D97706",
      light: "F4F6F9",
      border: "CBD5E1",
      text: "1E293B",
      white: "FFFFFF"
    },
    fonts: { base: 22, heading: 32 },
    borders: { style: BorderStyle.SINGLE, size: 1 }
  },
  
  minimal: {
    colors: {
      primary: "000000",
      secondary: "4B5563",
      accent: "3B82F6",
      light: "F9FAFB",
      border: "E5E7EB",
      text: "1F2937",
      white: "FFFFFF"
    },
    fonts: { base: 20, heading: 28 },
    borders: { style: BorderStyle.SINGLE, size: 0.5 }
  },
  
  dark: {
    colors: {
      primary: "1F2937",
      secondary: "374151",
      accent: "F59E0B",
      light: "111827",
      border: "4B5563",
      text: "F9FAFB",
      white: "1F2937"
    },
    fonts: { base: 22, heading: 32 },
    borders: { style: BorderStyle.SINGLE, size: 1 }
  }
};
