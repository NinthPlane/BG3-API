### Description

This query is used if [CrimeInvestigatorConfrontSuspect](CrimeInvestigatorConfrontSuspect.md) succeeds and the `_Investigator` will interrogate the suspect. When the query succeeds, interrogation will begin.

The query will fail if:

- The `_CrimeID` is invalid.
- The `_Investigator` is not investigating.
- If the disturbance’s **ignoreCantTalk** property is false and the `_Investigator` cannot talk.

### Further Information

- If the query fails, the `_Investigator` will enter the confrontation state instead.

### Full Definitions

`query CrimeInvestigatorEnterInterrogationState((INTEGER)_CrimeID, (CHARACTER)_Investigator, (INTEGER)_IgnoreCantTalk, [out](INTEGER)_Success)`

### See Also

- [CrimeInvestigatorConfrontSuspect](CrimeInvestigatorConfrontSuspect.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeInvestigatorEnterInterrogationState)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeInvestigatorEnterInterrogationState)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeInvestigatorEnterInterrogationState)
