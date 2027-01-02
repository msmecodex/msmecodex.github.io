export const guides = {
  mobilev: {
    title: "How do I cast a PDF from a Mac to Android TV?",
    answer: "Use Mobilev on your Mac to send the PDF over Wi-Fi to Mobilev TV. For a local file, the two devices can communicate without an internet connection.",
    steps: [
      "Install Mobilev on your Mac with the Homebrew command above. Install Mobilev TV on your Android TV or Google TV.",
      "Connect both devices to the same Wi-Fi network. Open Mobilev TV and leave the pairing screen visible.",
      "Select the TV in Mobilev on your Mac and enter the six-digit PIN shown on the TV.",
      "Choose your PDF and start casting. Use private mode if you only want to share that file.",
    ],
    tip: "If the TV is missing, enter its IP address and PIN manually. Internet streams still need an internet connection.",
    alt: "Mobilev on Android asking for the pairing PIN shown on the TV",
    width: 333,
  },
  "mobilev-tv": {
    title: "Why can’t Mobilev find my TV?",
    answer: "Open Mobilev TV on the television and check that both devices are on the same local network. If discovery fails, pair manually using the TV’s address and PIN.",
    steps: [
      "Check that the receiver is running on Android TV or Google TV. Keep its QR code and current pairing PIN on screen.",
      "Connect your phone or Mac to the same network. Guest Wi-Fi can prevent devices from communicating with each other.",
      "Open Mobilev on your phone and scan the QR code. For manual pairing, enter the TV’s IP address and six-digit PIN in Mobilev.",
      "Try a local photo first. If the photo appears, the connection works and you can check the original file separately.",
    ],
    tip: "If another phone is controlling the TV, disconnect that sender before pairing a new device.",
    alt: "Mobilev TV receiver pairing screen with a QR code and PIN",
    width: 1052,
  },
  tactpdf: {
    title: "How do I turn a Hindi scan into searchable text?",
    answer: "Use TactPDF’s on-device OCR to recognize Hindi or English text. Scanning and recognition work offline on Android without an account.",
    steps: [
      "Place the document on a contrasting surface in even light. Scan the page and check that the crop includes the top and bottom of each line.",
      "Run OCR on the scanned page. Compare the recognized text with the original, especially names, vowel marks and numbers.",
      "For example, if the page says आवेदन संख्या १२३, check that all three digits appear in the result. Correct any errors before export.",
      "Export a searchable PDF to keep the page layout or a TXT file for editing. Search for a word from the original to confirm the result.",
    ],
    tip: "For a self-attested copy, add the stamp after reviewing the page. Save a separate copy so the original scan stays unchanged.",
    alt: "TactPDF home screen with document scanning tools",
    width: 370,
  },
  floorify3d: {
    title: "How do I turn a PDF floor plan into a 3D model?",
    answer: "Import the plan into Floorify 3D on Android, check the detected walls against the drawing, then save or export the model.",
    steps: [
      "Choose a PDF, JPG or PNG with clear wall outlines. For a CAD drawing, export the floor plan as a PDF first.",
      "Import the drawing and review the detected rooms. Optional Offline AI can help identify openings and stairs.",
      "Compare the top-down view with the drawing. Check doorways and wall positions, adjust wall height and rotate the model to inspect each room.",
      "Save the project on your device. Choose GLB for a single model file or OBJ with its MTL file for compatible editors.",
    ],
    tip: "If two rooms appear joined, check the source for faint or broken wall lines. Try a clearer export before sharing the model.",
    alt: "Floorify 3D showing the rooms and walls of the converted plan",
    width: 264,
  },
};
