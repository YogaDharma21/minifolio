# Glossary

Single context. Words we use for the portfolio.

| Term | Meaning |
| ---- | ------- |
| Hero | Top section with name, role, short description, work link, profile links, meta line, photo, resume button, tech stack list. Has id about. |
| Resume button | Pill button under the photo on desktop, in text flow on mobile. Width matches the photo at 220 px on desktop. Downloads `yoga-dharma-resume.pdf`. Dummy file for now. |
| Photo | Portrait image at `apps/web/public/photo.jpg`. Shown left of hero text, 220 px wide, 3/4 ratio. |
| Meta line | Small muted line under profile links. Holds experience length and location with flag. Format is 1 yr experience, Bali Indonesia with flag. |
| Tech stack list | Row of 5 white monochrome icons with no boxes. Files in `apps/web/public/icons` come from Simple Icons. Each icon shows its label only on hover. Laravel, Next.js, NestJS, Expo, Python. |
| Project card | One dark tile in a single column. Has no visible title or description at rest. The whole card links to its detail route. On hover it shows a bottom bar with title and chips stacked left and arrow centered right. |
| Project grid | Single column list. Holds exactly 3 project cards. No filter, no index label. Data is inline in the grid component. |
| Project detail | One static route per project at `/projects/focustrackers`, `/projects/subkeeps`, `/projects/pocketchecker`. Each page is its own file so layouts can diverge later. |
| Footer | Minimal bottom row. Holds GitHub link and LinkedIn link only. No large word, no fade, no Back to top button. |
| Navbar | Sticky pill bar at top. Left holds name and place with no flag and links home to `/`. Right holds About Me linking to `/about` and Experience linking to `/about#experience`. On mobile the links hide behind a hamburger button that opens a dropdown panel, and the place text hides to save space. |
| About intro | Professional first person block on the `/about` route in four short lines. Says Yoga Dharma is a software engineer based in Bali, Indonesia, enjoys turning ideas into working software, reads manga when bored, and closes with that's about it. |
| Education | Section above Experience on the `/about` route. Two rows, newest first. Institut Teknologi dan Bisnis STIKOM Bali from Aug 2024 to Present, SMK TI Bali Global Denpasar high school from Jul 2021 to Jun 2024. |
| Experience | Section with id experience on the `/about` route only. Two cards, newest first. Each card holds role, linked place, period, program badge, summary, and bullets. Fullstack Web Developer at ITB Stikom Bali from Dec 2025 to Present under Community service program with school system details. Software Engineer Intern at Balitop Digima Solutions from Jul 2022 to Nov 2022 under Internship with WordPress and React details. Stikom and ITB Stikom Bali are the same place. Landing holds no experience list. |
