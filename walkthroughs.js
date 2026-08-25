/*
  HOW TO ADD OR EDIT A WALKTHROUGH
  --------------------------------
  1. Copy one of the { ... } blocks below (including the commas).
  2. Paste it inside the [ ] list, anywhere you like.
  3. Change the text between the quotes " " for each field.
  4. Save the file (on GitHub: click the pencil icon, edit, then "Commit changes").
  5. Your live site updates automatically within a minute — no other files need to change.

  FIELD GUIDE
  - platform:    "OverTheWire", "TryHackMe", "HackTheBox", etc.
  - title:       Name of the room / level / box.
  - description: 1-2 short sentences on what it covers.
  - status:      "completed" or "in-progress"
  - link:        Link to your write-up (Notion, GitHub, blog, PDF). Leave as "" if you don't have one yet.
*/

const WALKTHROUGHS = [
    {
    platform: "OverTheWire",
    title: "Bandit — Full Series (Levels 0–33)",
    description: "Complete level-by-level walkthrough of the Bandit wargame, covering SSH login, file permissions, hidden files, find/grep/sort filtering, base64 and ROT13 decoding, hex dumps, and multi-layer decompression to escalate through each level.",
    status: "completed",
    link: ""
  },
  // Empty for now — copy the template below to add your first walkthrough.
  // {
  //   platform: "OverTheWire",
  //   title: "Bandit — Full Series",
  //   description: "Level-by-level walkthrough covering Linux fundamentals, file permissions, and basic privilege escalation.",
  //   status: "completed",
  //   link: ""
  // },
  {
    platform: "OverTheWire",
    title: "Bandit Over the wire",
    description: "Worked through the OverTheWire Bandit wargame from Level 0 to Level 33, practicing Linux fundamentals, SSH access, file discovery, hidden files, permissions, and command-line problem solving. This walkthrough shows my hands-on approach to enumeration and structured troubleshooting across progressively harder challenges.",
    status: "completed",
    link: ""
  },
];
