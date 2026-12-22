# mendel-heredity — audit 2026-12-22

Independent accuracy check of the published event. The English text was checked; ru/ky/tr were compared for the errors below.

## Errors
- "he steered Mendel toward testing it in hawkweed (*Hieracium*) instead": Mendel chose hawkweed himself. His first letter to Nägeli shows he had already made Hieracium crosses in the summer of 1866, before the two were in contact. Languages: en, tr, ru, ky. https://www.ebi.ac.uk/europepmc/webservices/rest/PMC5161265/fullTextXML
  Fix: "Nägeli wrote back, but he was unconvinced the pattern was a general law rather than a quirk of peas. The plant they went on to discuss was hawkweed (*Hieracium*), which Mendel had already begun to cross."
- "by the 1940s those factors had a name of their own: genes": Wilhelm Johannsen coined "gene" in 1909. Languages: en, tr, ru, ky. https://www.genome.gov/25520244/online-education-kit-1909-the-word-gene-coined
  Fix: "The factors got a name of their own in 1909: genes." (placed before the Morgan sentence)
- "It took until 1953 for anyone to see what a gene was actually made of": that genes are made of DNA was proposed by Avery's group in 1944 and strongly supported by Hershey and Chase in 1952. 1953 gave the structure. Languages: en, tr, ru, ky. https://www.genome.gov/25520250/online-education-kit-1944-dna-is-transforming-principle · https://www.genome.gov/25520254/online-education-kit-1952-genes-are-made-of-dna
  Fix: "In the 1940s and early 1950s experiments showed that genes are made of DNA, and in 1953 its double helix was worked out"
- `builds_on: darwin-origin-of-species`: the pea experiments ran from 1856 to 1863. Mendel got his German translation of the Origin in 1863, and it is unlikely that he knew of Darwin before then. Data field, so all languages. https://www.nature.com/articles/s41437-022-00526-0
  Fix: remove the link.

## Legend or exaggeration
- "quietly undermined both his and Nägeli's confidence in it": van Dijk and Ellis argue that the "frustrating failure" is a misreading. Mendel was interested in hybrids that do not segregate and saw them as a second type beside the pea type. Languages: en, tr, ru, ky. https://www.ebi.ac.uk/europepmc/webservices/rest/PMC5161265/fullTextXML
  Fix: "Mendel's hawkweed results looked nothing like his pea results, and they did nothing to persuade Nägeli." (cut the rest)
- "he did little further research before his death in 1884": he worked on Hieracium for about seven years after the peas, well past his election as abbot in 1868, and also crossed other plants. Languages: en, tr, ru, ky. Same URL.
  Fix: "after the early 1870s he did little further plant research"
- "Mendel's seven pea traits happened to sit far enough apart ... that linkage never showed up": one pair, pod shape and stem height (v-le), is close enough that Blixt says it "ought to have shown linkage". Mendel's paper does not report that cross. Languages: en, tr, ru, ky. https://www.nature.com/articles/256206a0 · https://www.mun.ca/biology/scarr/Pisum_linkage_map.html
  Fix: "Most of Mendel's seven traits sit far enough apart that linkage would not show, and he reported no test of the one pair that might have revealed it"

## Checked and right
Vienna 1851-1853 with Doppler, Ettingshausen and Unger, and 28,000 plants: https://gregormendel200.org/gregor-mendel-2/viennese-influences/
Lectures of 8 February and 8 March 1865, print in 1866: https://www.ebi.ac.uk/europepmc/webservices/rest/PMC4299709/fullTextXML
Three rediscoverers in 1900: https://www.genome.gov/25520238/online-education-kit-1900-rediscovery-of-mendels-work · "Genetics", Bateson, 1905: https://historyofinformation.com/detail.php?entryid=4289
Eye trouble from 1869: https://www.nature.com/articles/s41437-022-00546-w
Not checked: the Fisher 1936 note and the portrait's Commons page. The figure of 40 reprints was seen only in search summaries.

## Corrected in the repository — 2026-12-22
All findings, all four languages.
- Data: `builds_on` was ["darwin-origin-of-species"], now []. The event text never mentioned Darwin. <https://www.nature.com/articles/s41437-022-00526-0>
- Hawkweed: instead of "did nothing to persuade Nägeli", the text says Mendel saw a second, constant kind of hybrid there. <https://pmc.ncbi.nlm.nih.gov/articles/PMC5161265/>
- Also changed in tr: hawkweed was "tarla çiçeği", now "şahinotu"; the either/or traits were "açık uçlu" (open-ended).
