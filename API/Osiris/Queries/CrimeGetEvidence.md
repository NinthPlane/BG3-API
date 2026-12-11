### Description

Return the Nth piece of evidence of a disturbance/crime.

Parameters:

- `_Crime`: the disturbance/crime ID
- `_Index`: the index of the evidence you want to obtain, 1-based. If larger than the number of evidence entities, the query fails.
- `_Evidence`: the returned evidence

### Further Information

See [CrimeTransferEvidenceTo](../Calls/CrimeTransferEvidenceTo.md).

### Full Definitions

`query CrimeGetEvidence((INTEGER)_CrimeID, (INTEGER)_Index, [out](GUIDSTRING)_Evidence)`

### Example(s)

```
IF
CrimeProcessingStarted(_CrimeID, 0)
AND
CrimeGetType(_CrimeID, _Type)
AND
QRY_CRIME_IsCrimeFamilyMember(_Type, "MoveForbiddenItem")
AND
CrimeGetEvidence(_CrimeID, 1, _Evidence)
AND
GetOwner((ITEM)_Evidence, _Owner)
THEN
PROC_TryCreatePickUpEvidenceCrime(_CrimeID, "PickupEvidence_Unnoticed", _Owner);
```

### See Also

- [CharacterRegisterCrime](CharacterRegisterCrime.md)
- [CrimeAddEvidence](CrimeAddEvidence.md)
- [CrimeAddItemEvidence](CrimeAddItemEvidence.md)
- [CrimeGetNumberOfEvidence](CrimeGetNumberOfEvidence.md)
- [CrimeHasEvidence](CrimeHasEvidence.md)
- [CrimeMergeEvidenceFrom](../Calls/CrimeMergeEvidenceFrom.md)
- [CrimeTransferEvidenceTo](../Calls/CrimeTransferEvidenceTo.md)
- [OnCrimeMergedWith](../Events/OnCrimeMergedWith.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeGetEvidence)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeGetEvidence)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeGetEvidence)
