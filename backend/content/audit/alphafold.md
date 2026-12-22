# alphafold — audit 2026-12-22

Independent accuracy check of the published event. The English text was checked; ru/ky/tr were compared for the errors below.

## Errors

- "AlphaFold 2 learned from about 170,000 structures in the Protein Data Bank released before May 2018": two figures that do
  not belong together. The training cut-off was 30 April 2018, when the bank held about 139,000 entries. It passed 170,000
  only in 2020; that is the round figure DeepMind gave in its announcement, without the cut-off. Languages: en, tr, ru, ky.
  https://pmc.ncbi.nlm.nih.gov/articles/PMC8371605/ ·
  https://deepmind.google/discover/blog/alphafold-a-solution-to-a-50-year-old-grand-challenge-in-biology/ · count by release
  date from the archive's own search service, https://search.rcsb.org/rcsbsearch/v2/query (139,403 entries up to
  30 April 2018; 171,391 up to 30 November 2020)
  Fix: "AlphaFold 2 learned from the structures in the Protein Data Bank released before May 2018, well over 100,000 of them."
  The origami paragraph needs the same change: "after having studied more than 100,000 finished figures".
- "In 2011 Debora Marks, Chris Sander and their colleagues — and, independently, Martin Weigt's group — showed that these
  paired changes alone were enough to rebuild a protein's fold": the two were not independent. Marks and Sander are
  co-authors of the Weigt group's 2011 paper, and their own paper thanks Weigt for his role in developing the method it uses.
  The Weigt group's paper predicted which amino acids touch; the paper that rebuilt three-dimensional folds was the
  Marks–Sander one. Languages: en, tr, ru, ky. https://pmc.ncbi.nlm.nih.gov/articles/PMC3233603/ ·
  https://api.crossref.org/works/10.1073/pnas.1111471108
  Fix: "In 2011 Debora Marks, Chris Sander and their colleagues, using a method Martin Weigt helped to develop, showed that
  these paired changes alone were enough to rebuild a protein's fold."

## Checked and right

- 0.96 Å against 2.8 Å, the 1.4 Å carbon atom, about 100,000 known structures, 128 processor cores, one week plus four days
  of training: https://pmc.ncbi.nlm.nih.gov/articles/PMC8371605/
- 58.9 against 52.5 in 2018; 88 of 97 targets and 92.4 in 2020; 200 million structures in July 2022; AlphaFold 3:
  https://en.wikipedia.org/wiki/AlphaFold
- Moult and Fidelis in 1994, the score of about 90, Lupas's "close to a decade":
  https://deepmind.google/discover/blog/alphafold-a-solution-to-a-50-year-old-grand-challenge-in-biology/
- 98.5 percent of human proteins, 58 percent of residues: https://www.nature.com/articles/s41586-021-03828-1
- Anfinsen, Moore and Stein: https://en.wikipedia.org/wiki/Christian_B._Anfinsen · Levinthal:
  https://en.wikipedia.org/wiki/Levinthal%27s_paradox · Hodgkin's 35 years on insulin:
  https://en.wikipedia.org/wiki/Dorothy_Hodgkin
- Baek and RoseTTAFold: https://www.ipd.uw.edu/2021/07/rosettafold-accurate-protein-structure-prediction-accessible-to-all/
- Nobel citations: https://www.nobelprize.org/prizes/chemistry/2024/press-release/ · two million users in 190 countries:
  https://www.nobelprize.org/prizes/chemistry/2024/popular-information/
- Drawing of ribonuclease S, 1980: https://commons.wikimedia.org/wiki/File:RibonucleaseS_ribbon_drawing_scratchboard.png
- Moult's "in some sense the problem is solved": https://www.freethink.com/articles/protein-structures · Xu's group in CASP12 and
  CASP13: https://www.biorxiv.org/content/10.1101/624460v1.full-text

Not confirmed on a page opened in this session: that Baker's group placed second at CASP14, and that Jianyi Yang
co-developed trRosetta. Nothing found contradicts either.

## Corrected in the repository — 2026-12-22

All findings, all four languages.
