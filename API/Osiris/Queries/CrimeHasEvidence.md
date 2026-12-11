### Description

Returns whether the specified character/item/trigger is part of the evidence of a disturbance/crime.

Parameters:

- `_CrimeID`: the disturbance/crime’s ID
- `_Evidence`: the thing of which to check whether it’s part of the evidence
- `_HasEvidence`: `1` if `_Evidence` is part of the disturbance/crime’s evidence, `0` if not

### Further Information

See [CrimeTransferEvidenceTo](../Calls/CrimeTransferEvidenceTo.md).

### Full Definitions

`query CrimeHasEvidence((INTEGER)_CrimeID, (GUIDSTRING)_Evidence, [out](INTEGER)_HasEvidence)`

### See Also

- [CharacterRegisterCrime](CharacterRegisterCrime.md)
- [CrimeAddEvidence](CrimeAddEvidence.md)
- [CrimeAddItemEvidence](CrimeAddItemEvidence.md)
- [CrimeGetEvidence](CrimeGetEvidence.md)
- [CrimeGetNumberOfEvidence](CrimeGetNumberOfEvidence.md)
- [CrimeMergeEvidenceFrom](../Calls/CrimeMergeEvidenceFrom.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeHasEvidence)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeHasEvidence)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeHasEvidence)
