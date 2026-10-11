# Glossary

Single context. Words we use for the portfolio.

| Term | Meaning |
| ---- | ------- |
| Hero | Top section with name, role, short description, work link, profile links, meta line, photo, resume button, tech stack list. Has id about. |
| Resume button | Pill button under the photo on desktop, in text flow on mobile. Width matches the photo at 220 px on desktop. Downloads `yoga-dharma-resume.pdf`. Dummy file for now. |
| Photo | Portrait image at `apps/web/public/photo.jpg`. Shown left of hero text, 220 px wide, 3/4 ratio. |
| Meta line | Small muted line under profile links. Holds experience length and location with flag. Format is 1 Year experience, Bali Indonesia with flag. |
| Tech stack list | Row of 5 white monochrome icons with no boxes. Files in `apps/web/public/icons` come from Simple Icons. Each icon shows its label only on hover. Laravel, Next.js, NestJS, Expo, Python. |
| Project card | One dark tile in a single column. The whole card links to its detail route. The preview sits on top and the title with tech stack stays visible below it on all screen sizes, since phones have no hover. |
| Project grid | Single column list. Holds exactly 3 project cards. No filter, no index label. Data is inline in the grid component. |
| Project detail | One static route per project at `/projects/focustrackers`, `/projects/subkeeps`, `/projects/pocketchecker`. Each page is its own file so layouts can diverge later. |
| FocusTrackers | Product name for the Flow timer and Focus Shield blocker. Portfolio uses FocusTrackers. Icon file is `apps/web/public/focustrackers-icon.png`, copied from the Focus repo. |
| Focus Shield | Blocking feature inside FocusTrackers. Blocks only while a Flow session is active. Allowed sites win over blocked sites. Portfolio shows it with interactive dummy components. No real blocking happens here. |
| Flow timer | Count-up timer in FocusTrackers. Break length is 1/5th of Flow time. Portfolio replica shows 25:00 with a 5 min calculated break. |
| Lofi-Beats | Single curated music track in FocusTrackers. Portfolio replica shows the player with volume at 70 percent. |
| Session history | Automatic log of Focus sessions with title, length, and timestamp. Feeds day progress, streaks, focus trend, and distraction breakdown. |
| SubKeeps | Product name for the finance and subscription tracker. Portfolio uses SubKeeps. Icon file is `apps/web/public/subkeeps-icon.png`, copied from the Subkeep repo. Stack pills are Next.js and Expo. Live site is subkeeps.my.id. |
| PocketChecker | Product name for the departure checklist. Portfolio uses PocketChecker. Icon file is `apps/web/public/pocketchecker-icon.png`, copied from the pocket-check repo. Stack pills are Next.js, Electron, and Expo. Live site is pocketchecker.my.id. |
| Footer | Minimal bottom row. Holds GitHub link and LinkedIn link only. No large word, no fade, no Back to top button. |
| Navbar | Sticky pill bar at top. Left holds name and place with no flag and links home to `/`. Right holds About Me linking to `/about` and Experience linking to `/about#experience`. On mobile the links hide behind a hamburger button that opens a dropdown panel, and the place text hides to save space. |
| About intro | Professional first person block on the `/about` route in four short lines. Says Yoga Dharma is a software engineer based in Bali, Indonesia, enjoys turning ideas into working software, reads manga when bored, and closes with that's about it. |
| Education | Section above Experience on the `/about` route. Two rows, newest first. Institut Teknologi dan Bisnis STIKOM Bali from Aug 2024 to Present, SMK TI Bali Global Denpasar high school from Jul 2021 to Jun 2024. |
| Experience | Section with id experience on the `/about` route only. Two cards, newest first. Each card holds role, linked place, period, program badge, summary, and bullets. Fullstack Web Developer at ITB Stikom Bali from Dec 2025 to Present under Community service program with school system details. Software Engineer Intern at Balitop Digima Solutions from Jul 2022 to Nov 2022 under Internship with WordPress and React details. Stikom and ITB Stikom Bali are the same place. Landing holds no experience list. |
| Preview loop | Infinite story loop inside a Project card preview on landing. One per product, max 3 rows each. PocketChecker checks, deletes, and re-adds a task. SubKeeps cancels a charge and slides in a replacement while the total rolls. FocusTrackers ticks the timer and slams in blocked sites. Each loop restarts on its exact start frame. |
| Page transition | Short fade plus rise on route change across `/`, `/about`, and `/projects/*`. |
| Reveal | Short fade plus rise when a Hero item or section enters view. Separate from Page transition and Preview loop. |
