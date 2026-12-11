### Description

This query is the one that we use to have an NPC `_Searcher` go through a `_Criminal`’s inventory to try to find the evidence related to the disturbance of `_CrimeID`. It has output parameters that can adjust the level of guilt:

- `_SomeEvidenceFoundForCurrentCrime`
- `_FoundAllEvidenceForCurrentCrime`
- `_GuiltyFound`

### Full Definitions

`query CrimeFindEvidence((INTEGER)_CrimeID, (CHARACTER)_Searcher, (CHARACTER)_Criminal1, (CHARACTER)_Criminal2, (CHARACTER)_Criminal3, (CHARACTER)_Criminal4, [out](INTEGER)_SomeEvidenceFoundForCurrentCrime, [out](INTEGER)_FoundAllEvidenceForCurrentCrime, [out](INTEGER)_GuiltyFound)`

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeFindEvidence)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeFindEvidence)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeFindEvidence)
