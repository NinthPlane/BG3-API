### Description

Returns the number of evidence objects associated with a particular disturbance/crime.

Parameters:

- `_CrimeID`: the disturbance/crime’s ID
- `_NumEvidence`: the number of evidence objects associated with it

### Further Information

See [CrimeTransferEvidenceTo](../Calls/CrimeTransferEvidenceTo.md).

### Full Definitions

`query CrimeGetNumberOfEvidence((INTEGER)_CrimeID, [out](INTEGER)_NumEvidence)`

### Example(s)

```
QRY
QRY_CRIME_GetFirstPickupableEvidenceIndex((INTEGER)_CrimeID)
AND
CrimeGetNumberOfEvidence(_CrimeID, _NumEvidence)
AND
QRY_DoNTimes(_NumEvidence)
AND
DB_QRY_RTN_DoNTimes(_Index)
AND
NOT DB_QRY_RTN_CRIME_GetFirstPickupableEvidenceIndex(_)
AND
CrimeGetEvidence(_CrimeID, _Index, _Evidence)
AND
QRY_CRIME_IsValidEvidence(_Evidence, 1)
THEN
DB_QRY_RTN_CRIME_GetFirstPickupableEvidenceIndex(_Index);
```

### See Also

- [CharacterRegisterCrime](CharacterRegisterCrime.md)
- [CrimeAddEvidence](CrimeAddEvidence.md)
- [CrimeAddItemEvidence](CrimeAddItemEvidence.md)
- [CrimeGetEvidence](CrimeGetEvidence.md)
- [CrimeHasEvidence](CrimeHasEvidence.md)
- [CrimeMergeEvidenceFrom](../Calls/CrimeMergeEvidenceFrom.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeGetNumberOfEvidence)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeGetNumberOfEvidence)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeGetNumberOfEvidence)
