import { mkdirSync, writeFileSync } from 'node:fs';

const line =
  "At 1% my phone becomes a hospice patient: screen dimmed, apps saying goodbye, me whispering 'stay with me' to a charger across the room.";

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);
