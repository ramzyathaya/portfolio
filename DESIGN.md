# Design direction

Describes the identity this site already has. Ramzy chose to keep it on 2027-01-02. Exact values live in `src/app/globals.css`.

Reading this as: a personal portfolio for recruiters and researchers, in a quiet technical style built around live network traffic.

Dial: ENERGY 2 / RHYTHM 2 / MOTION 2

## Identity

- **Motif:** packets moving along traces. Blue traffic arrives, red traffic is stopped. It shows the subject of the research, so it appears in the hero, the project diagrams and the 404 page, and nowhere else as decoration.
- **Focal point:** the headline and portrait in the hero, then the thesis project.

## Choices and reasons

| Choice | Reason |
| --- | --- |
| Dark by default, with a light theme | Blue and red packets read clearly on black, like a monitoring screen. The toggle leaves the choice to the reader. |
| One blue accent, red only for attacks, green only for availability | Each color has one meaning. |
| Geist Sans, no monospace | Plain and legible at small sizes, which suits tables and figures. |
| Cards only for the thesis project, the paper and the model layers | A box marks something that stands apart. Other projects are separated by space and a line. |
| Radius: 16px cards, 10px buttons, 7px tags | Larger surfaces get larger corners. |
| Icons only where they name an action or a place | Download, copy, back, next, external link, contact details. |

## Motion

Packets and diagram flows loop because they show traffic. The navigation bar has a pause button, and the system setting for reduced motion stops them. The work timeline fills on scroll. Text does not animate in.

## Copy

First person, plain verbs, sentence case. Every number comes from the paper, a project report or a repository. Limits are stated next to results.
