# crispr-cas9 — audit 2026-12-22

Independent accuracy check of the published event. The English text was checked; ru/ky/tr were compared for the errors below.

## Errors
- "an honour that, by the Nobel Committee's own rules, could not also name Zhang, Church, Jinek, Chylinski, Šikšnys, or the Danisco and Mojica research": the rule allows up to three people. The prize went to two, so one of them could have been named; leaving the place empty was a choice. Languages: en, tr, ru, ky. <https://www.nobelprize.org/organization/statutes-of-the-nobel-foundation/> <https://www.nobelprize.org/prizes/chemistry/2020/press-release/>
  Fix: "an honour that can be shared by three people at most, but that named none of the others: not Zhang, Church, Jinek, Chylinski or Šikšnys, nor the Danisco and Mojica research"
- "spent a decade trying to convince a skeptical field of it: many of the spacers matched pieces of virus DNA": Mojica first wrote this up in 2003; after several journals refused it, the paper was accepted in February 2005. That is about two years. Languages: en, tr, ru, ky. <https://en.wikipedia.org/wiki/Francisco_Mojica>
  Fix: "In 2003 Mojica noticed something else, and spent two years getting a paper about it accepted"
- "first flagged in the 1990s by a Spanish microbiologist": the repeats were first described in 1987 by Ishino and colleagues, in *E. coli*. Languages: en, tr, ru, ky. <https://en.wikipedia.org/wiki/CRISPR>
  Fix: "first glimpsed in 1987 by Japanese researchers, studied from the 1990s by a Spanish microbiologist working on salt-loving microbes"
- "proven to work by food scientists … a decade before anyone used it to edit a human gene": the Danisco proof is from 2007 and the first editing of human cells from January 2013, by this event's own dates: about six years. Languages: en, tr, ru, ky. <https://www.broadinstitute.org/what-broad/areas-focus/project-spotlight/crispr-timeline>
  Fix: "six years before anyone used it to edit a human gene"
- "US patent judges ruled for … the Broad Institute, on the grounds that editing genes inside living cells was a separate, non-obvious invention … first in 2017, again in 2022, and once more in March 2026": that was the ground in 2017 only. The later case was about priority, that is, who had the invention in living cells first. Languages: en, tr, ru, ky. <https://www.mofo.com/resources/insights/260407-the-ptab-reaffirms-priority-decision-for-crispr-ip> <https://en.wikipedia.org/wiki/CRISPR_gene_editing>
  Fix: "US patent judges ruled for Zhang's institution, the Broad Institute: in 2017 because editing inside living cells counted as a separate invention from cutting DNA in a tube, and in 2022 and again in March 2026 because they found the Broad had got there first"
- "It reached medicine on 8 December 2023, when the US Food and Drug Administration approved Casgevy": the United Kingdom approved it first, in November 2023. Languages: en, tr, ru, ky. <https://www.gov.uk/government/news/mhra-authorises-world-first-gene-therapy-that-aims-to-cure-sickle-cell-disease-and-transfusion-dependent-thalassemia>
  Fix: "It reached medicine in late 2023, when first the United Kingdom, in November, and then the United States, on 8 December, approved Casgevy"

## Legend or exaggeration
- "could simply be rewritten to redirect the cut anywhere at all": Cas9 cuts only next to a short fixed sequence called a PAM. It is common (about every 8 to 12 letters in the human genome), so "almost any", as the summary says, is right. Languages: en, tr, ru, ky. The tr and ru summaries also say "any". <https://en.wikipedia.org/wiki/CRISPR_gene_editing>
  Fix: "redirect the cut almost anywhere"
- "submitted an almost identical finding": the findings were similar, but the Broad Institute's timeline names the fusion into a single guide RNA as what the Charpentier and Doudna paper added. Languages: en, tr, ru, ky. <https://www.broadinstitute.org/what-broad/areas-focus/project-spotlight/crispr-timeline>
  Fix: "submitted a very similar finding, though without the single guide RNA,"

## Unverified
- "to the journal Cell in early 2012; it was rejected without being sent for review, then rejected again elsewhere": Wikipedia has one rejection, from *Cell Reports*, submitted on 18 April 2012, and then PNAS. Other accounts could not be opened. Languages: en, tr, ru, ky. <https://en.wikipedia.org/wiki/Virginijus_%C5%A0ik%C5%A1nys>
  Fix: "to a leading journal in April 2012; it was rejected without being sent for review, and did not appear until…"
- "CRISPR-Cas9 became biology's most widely used research tool": no source found for a ranking. Languages: en, tr, ru, ky.
  Fix: "became one of biology's most widely used research tools"
- "months and tens of thousands of dollars per target" (zinc fingers and TALENs): Wikipedia confirms harder and slower, but no figure was found. Languages: en, tr, ru, ky. <https://en.wikipedia.org/wiki/CRISPR_gene_editing>
  Fix: "a slow and costly process for each target"

## Checked and right
Mojica's 1993 start and the 2001 name; the 2007 Danisco experiment; Zhang and Church in Science in 2013; the 2018 Kavli Prize; the Nobel citation and first all-women team; the 2025 appeal ruling and 26 March 2026 decision; the FDA date. <https://en.wikipedia.org/wiki/CRISPR> <https://www.broadinstitute.org/what-broad/areas-focus/project-spotlight/crispr-timeline> <https://www.kavliprize.org/prizes-and-laureates/prizes/2018-kavli-prize-nanoscience> <https://www.nobelprize.org/prizes/chemistry/2020/press-release/>
Not opened (automated access refused): the Science and PNAS papers and the Science news articles. The patent filing dates and the PNAS date of 25 September were not confirmed.

## Corrected in the repository — 2026-12-22
All findings, all four languages. Two went further than the suggested fix:
- Šikšnys: "25 September … three months after" became "in September 2012 … more than two months after", because the paper is dated 4 September online. <https://en.wikipedia.org/wiki/Virginijus_%C5%A0ik%C5%A1nys>
- why_it_matters said a human therapy came "within a decade"; the first approval was in November 2023, eleven years after the paper. <https://www.gov.uk/government/news/mhra-authorises-world-first-gene-therapy-that-aims-to-cure-sickle-cell-disease-and-transfusion-dependent-thalassemia>
