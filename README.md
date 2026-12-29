# 🍄 Micelio
### Learn to forage from those who have always done it.

**Human Computer Interaction · A.Y. 2026/2027**  
**Theme 2 · Environmental Sustainability**  
**Individual project by Martina Fava**

---

## Project overview

Micelio explores how people learn to recognise wild mushrooms and plants, decide what to pick or leave behind, and develop a more responsible relationship with nature. It addresses the loss of traditional foraging knowledge and the difficulties beginners face when trying to learn from reliable sources.

**Value proposition:** *Learn to forage from those who have always done it.*

## The problem

Beginners interested in foraging may lack access to an experienced person who can teach them. They may turn to recognition apps and online communities, where information can be incomplete or inconsistent. Other challenges include limited access to expert guidance, difficulty distinguishing similar species, and insufficient awareness of responsible harvesting practices.

## The solution

Micelio is a learning-oriented concept that connects beginners with experienced foragers and mycologists, both remotely and through guided field experiences. It prioritises human guidance, clear learning steps, responsible harvesting and explicit safety communication.

Micelio is an educational prototype. It **does not** identify mushrooms reliably, certify edibility, or replace a qualified mycologist or official inspection service. Never eat a wild mushroom based on this prototype or an online identification alone.

## Main user tasks

1. **Simple — Ask an expert:** resolve a doubt about a mushroom found in the woods before deciding what to do.
2. **Moderate — Check a harvest:** request an expert check before considering cooking a harvest.
3. **Complex — Learn with a mentor:** learn to recognise a new species with an experienced person, initially together and eventually more independently.

## Design process

- **A1 — Needfinding:** interviews explored foraging experience, beginner barriers, trust, safety and environmental responsibility. The findings were synthesised into user needs and design opportunities.
- **A2 — Storyboard and low-fidelity prototypes:** the project developed three user tasks, a storyboard and smartphone and desktop/tablet paper-prototype alternatives. The desktop/tablet direction was selected for the complex learning journey.
- **A3 — Heuristic evaluation:** an individual evaluation of the iNaturalist iOS application using Nielsen’s ten usability heuristics. The findings informed design considerations for Micelio. A3 evaluates iNaturalist, not Micelio.
- **A4 — Medium-fidelity prototype:** the complex learning journey was developed in Figma as five connected screens: Species Learning, Mentor Profile & Request, Request Confirmation, Live Session and Species Unlocked. The PDF deliverable presents the two selected screens required by the assignment, while the complete five-screen interactive flow remains available in Figma.
- **A5 — High-fidelity prototype and usability testing:** the front-end prototype was implemented with React and Vite, then evaluated with four participants. The A5 folder contains the test protocol, blank consent form template, anonymised questionnaires and observation sheets, and visual evidence from the usability sessions.

## Try the prototypes

- **Live high-fidelity prototype (Vercel):** https://micelio-ruddy.vercel.app/
- **Medium-fidelity interactive prototype (Figma):** https://www.figma.com/design/vF9tarsFV583e5xr2tBc4b/Micelio-%E2%80%93-A4-Medium-Fidelity-Prototype?node-id=63-2&t=dfy8Diqy49PsAS53-1
- **Source code:** https://github.com/marthinaf03/Micelio
- **Final HCI report:** [View the final report](Final%20Report/Micelio%20Final%20Report.pdf)

The Vercel deployment is a front-end demonstration. Selected interactions use browser LocalStorage; there is no production backend, real mentor messaging, live booking service or shared server-side account data.

## Repository structure

```text
Micelio/
├── A1/                          # Needfinding report and research artefacts
├── A2/                          # Storyboard, paper prototypes and flows
├── A3/                          # Individual heuristic evaluation of iNaturalist
├── A4/                          # Medium-fidelity prototype and documentation
├── A5/
│   ├── 01 - Test Protocol/      # Protocol, blank consent template, questionnaires
│   ├── 02 - Observation Sheets/ # Anonymised researcher observation sheets
│   ├── 03 - Test Evidence/      # Approved photographs and visual evidence
│   └── README.md
├── Final Report/
│   └── Micelio Final Report.pdf
├── public/                      # Public static assets
├── src/                         # React application and assets
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Privacy and research data

Completed consent forms containing names or signatures, participant contact details and non-anonymised research records must be kept outside this repository. Only blank templates and appropriately anonymised materials should be version-controlled.

Photographs and other visual evidence must only be shared when covered by the participants’ specific consent or other appropriate authorization. Participant identities in the evaluation documents are represented through anonymous codes (P01–P04).

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

To create and preview a production build:

```bash
npm run build
npm run preview
```

## Project information

- **Course:** Human Computer Interaction
- **Academic year:** 2026/2027
- **Theme:** Environmental Sustainability
- **Project:** Micelio
- **Author:** Martina Fava
- **Front-end:** React, Vite, CSS
- **Design:** Figma

---

*Micelio — Learn to forage from those who have always done it.*