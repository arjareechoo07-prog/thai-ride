// ===== ตั้งค่าเกม "ปั่นพิชิตคำสะกด" =====

// URL ของ Google Apps Script Web App (ได้หลัง Deploy ตาม SETUP.md)
// ตัวอย่าง: const GAS_URL = "https://script.google.com/macros/s/AKfycbx.../exec";
// ถ้าเว้นว่างไว้ เกมยังเล่นได้ แต่จะไม่มีตารางอันดับรวม และใช้คำถามที่เก็บในเครื่อง
const GAS_URL = "https://script.google.com/macros/s/AKfycbwibw1EVZ-lqObGDFLxsvepEN5iBjgUOMe_y3bA64A2c6kzaHCQJrsS2Dcjvi32mFs/exec";

// จำนวนคำถามที่สุ่มมาใช้ในแต่ละด่าน (0 = ใช้ทุกข้อในคลัง)
// เช่น ตั้งเป็น 10 เพื่อให้เล่นจบเร็วขึ้นและแต่ละรอบได้ข้อไม่ซ้ำกัน
const QUESTIONS_PER_STAGE = 0;
