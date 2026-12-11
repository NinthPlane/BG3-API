### Description

This query tells code that `_Interrogator` spotted a `_Suspect` while in investigation state for disturbance `_CrimeID`. The query returns `_StartInterrogation` as **1** for interrogate or **0** for confront, depending on the investigation kind.

The query will fail if:

- The `_CrimeID` is invalid.
- The `_Investigator` is not investigating.
- The disturbance is not in an investigation state.
- The `_Investigator` cannot confront the suspect.

### Full Definitions

`query CrimeInvestigatorConfrontSuspect((INTEGER)_CrimeID, (CHARACTER)_Investigator, (CHARACTER)_Suspect, [out](INTEGER)_StartInterrogation, [out](INTEGER)_Sucess)`

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeInvestigatorConfrontSuspect)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeInvestigatorConfrontSuspect)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeInvestigatorConfrontSuspect)
