export const initialQuizzes = [
  {
    id: 1,
    title: "Riyaziyyat Quiz",
    questions: [
      { id: 1, text: "2x + 6 = 14 tənliyinin kökü neçədir?", options: ["2", "4", "6", "8"], correctIndex: 1 },
      { id: 2, text: "Kvadratın sahəsi 49 sm² olarsa, perimetri neçə sm olar?", options: ["14 sm", "21 sm", "28 sm", "35 sm"], correctIndex: 2 },
      { id: 3, text: "Üçbucağın daxili bucaqlarının cəmi neçə dərəcədir?", options: ["90°", "180°", "270°", "360°"], correctIndex: 1 },
      { id: 4, text: "√144 + √25 ifadəsinin qiyməti neçədir?", options: ["15", "17", "19", "21"], correctIndex: 1 },
      { id: 5, text: "2³ · 2⁴ hasilinin qiyməti neçədir?", options: ["64", "128", "256", "32"], correctIndex: 1 },
      { id: 6, text: "Düzbucaqlının tərəfləri 6 sm və 8 sm olarsa, diaqonalı neçə sm-dir?", options: ["9 sm", "10 sm", "12 sm", "14 sm"], correctIndex: 1 },
      { id: 7, text: "log₂(32) neçəyə bərabərdir?", options: ["4", "5", "6", "8"], correctIndex: 1 },
      { id: 8, text: "sin(30°) neçəyə bərabərdir?", options: ["1/2", "√2/2", "√3/2", "1"], correctIndex: 0 },
      { id: 9, text: "Ədədi silsilədə a₁ = 3, d = 4 olarsa, a₅ neçədir?", options: ["15", "17", "19", "23"], correctIndex: 2 },
      { id: 10, text: "200 ədədinin 15%-i neçədir?", options: ["20", "25", "30", "35"], correctIndex: 2 }
    ]
  },
  {
    id: 2,
    title: "İnformatika Quiz",
    questions: [
      { id: 1, text: "1 bayt neçə bitdir?", options: ["4", "8", "16", "32"], correctIndex: 1 },
      { id: 2, text: "React-da komponentə məlumat ötürmək üçün nədən istifadə olunur?", options: ["props", "for", "switch", "class"], correctIndex: 0 },
      { id: 3, text: "İkilik say sistemində 1010 onluqda neçədir?", options: ["8", "10", "12", "14"], correctIndex: 1 },
      { id: 4, text: "CSS-də dairəvi qrafik çəkmək üçün hansı gradient işlədilir?", options: ["linear-gradient", "radial-gradient", "conic-gradient", "box-gradient"], correctIndex: 2 },
      { id: 5, text: "HTML-də ən böyük başlıq teqi hansıdır?", options: ["<h6>", "<h4>", "<h2>", "<h1>"], correctIndex: 3 },
      { id: 6, text: "JavaScript-də dəyişməz dəyişən elan etmək üçün hansı açar söz işlədilir?", options: ["var", "let", "const", "static"], correctIndex: 2 },
      { id: 7, text: "RAM yaddaş hansı növ yaddaşdır?", options: ["Daimi", "Əməli (müvəqqəti)", "Xarici", "Optik"], correctIndex: 1 },
      { id: 8, text: "1 KB neçə baytdır?", options: ["100", "512", "1000", "1024"], correctIndex: 3 },
      { id: 9, text: "React-da state yaratmaq üçün hansı hook istifadə olunur?", options: ["useState", "useLink", "useStyle", "useRoute"], correctIndex: 0 },
      { id: 10, text: "HTTP-də 'Tapılmadı' (Not Found) status kodu hansıdır?", options: ["200", "301", "404", "500"], correctIndex: 2 }
    ]
  },
  {
    id: 3,
    title: "Fizika Quiz",
    questions: [
      { id: 1, text: "Qüvvənin BS-də vahidi nədir?", options: ["Coul", "Nyuton", "Vatt", "Paskal"], correctIndex: 1 },
      { id: 2, text: "Sürətin vahidi hansıdır?", options: ["m/s", "m/s²", "kq·m/s", "N·m"], correctIndex: 0 },
      { id: 3, text: "Nyutonun 2-ci qanununun düsturu hansıdır?", options: ["F = m·a", "p = m·v", "A = F·s", "P = m·g"], correctIndex: 0 },
      { id: 4, text: "Kinetik enerjinin düsturu hansıdır?", options: ["mgh", "mv²/2", "kx²/2", "Fs"], correctIndex: 1 },
      { id: 5, text: "Sərbəstdüşmə təcilinin təqribi qiyməti neçədir?", options: ["8.5 m/s²", "9.8 m/s²", "12 m/s²", "6.67 m/s²"], correctIndex: 1 },
      { id: 6, text: "İşin BS-də vahidi nədir?", options: ["Vatt", "Coul", "Volt", "Om"], correctIndex: 1 },
      { id: 7, text: "İşığın vakuumda sürəti təqribən nə qədərdir?", options: ["3·10⁶ m/s", "3·10⁷ m/s", "3·10⁸ m/s", "3·10⁹ m/s"], correctIndex: 2 },
      { id: 8, text: "Cərəyan şiddətinin vahidi nədir?", options: ["Volt", "Amper", "Om", "Kl"], correctIndex: 1 },
      { id: 9, text: "İzotermik prosesdə hansı parametr sabit qalır?", options: ["Təzyiq", "Həcm", "Temperatur", "Kütlə"], correctIndex: 2 },
      { id: 10, text: "Təzyiqin vahidi nədir?", options: ["Paskal", "Nyuton", "Coul", "Vatt"], correctIndex: 0 }
    ]
  }
];
