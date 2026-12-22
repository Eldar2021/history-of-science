# apollo-11 — audit 2026-12-22

Independent accuracy check of the published event. The English text was checked; ru/ky/tr were compared for the errors below.

## Errors

- Person record for Margaret Hamilton, `"birth_year": 1936, "death_year": null`: she died on 30 September 2026, aged 90, after
  the draft was written. The record is shared, so this shows in all languages: en, tr, ru, ky.
  https://en.wikipedia.org/wiki/Margaret_Hamilton_(software_engineer)
  Fix: set `death_year` to 2026
- "the spacecraft was redesigned before anyone flew it again": nobody had yet flown in an Apollo spacecraft. The burned capsule
  was to have made the first crewed flight; that came with Apollo 7 in October 1968. Languages: en, tr, ru (ky is right).
  https://en.wikipedia.org/wiki/Apollo_1
  Fix: "the spacecraft was redesigned before anyone flew in it"

## Checked and right

Kennedy's speech, Kondratyuk's wartime notebooks and disappearance in 1942, Lau and Dolan, Houbolt's letter, launch, landing and
first-step times, the 1202/1201 alarms and their cause, core rope and the Waltham women, Garman and Bales, the fuel margin (about
25-30 seconds believed, about 50 found later), the audience figures, the Swiss foil (first set up, 77 minutes, only non-American
experiment), 21 days for the seismometer, 21.5 kg, N1 on 3 July, Luna 15, 400,000 people, 25.4 billion dollars, 382 kg, the 1970
magma-ocean papers. https://en.wikipedia.org/wiki/Apollo_11 · https://en.wikipedia.org/wiki/Lunar_orbit_rendezvous ·
https://en.wikipedia.org/wiki/Yuri_Kondratyuk · https://en.wikipedia.org/wiki/Apollo_program ·
https://en.wikipedia.org/wiki/N1_(rocket) · https://en.wikipedia.org/wiki/Luna_15 ·
https://en.wikipedia.org/wiki/Lunar_magma_ocean ·
https://www.nasa.gov/history/july-20-1969-one-giant-leap-for-mankind/ ·
https://www.esa.int/About_Us/50_years_of_ESA/Europeans_in_Apollo_First_flag_on_the_Moon ·
http://www.righto.com/2019/07/software-woven-into-wire-core-rope-and.html

## Corrected in the repository — 2026-12-22

All findings; ky was already right. Data: Margaret Hamilton `death_year` null → 2026
(https://news.mit.edu/2026/margaret-hamilton-computing-pioneer-dies-1007).
