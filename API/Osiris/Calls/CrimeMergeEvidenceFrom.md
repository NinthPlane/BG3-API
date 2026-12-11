### Description

Add all tracked evidence from one disturbance/crime to another one.

Parameters:

- `_TargetCrimeID`: the disturbance to which to add the evidence
- `_SourceCrimeID`: the disturbance from which to copy the evidence (the evidence does not get removed from this source)

### Further Information

See [CrimeTransferEvidenceTo](CrimeTransferEvidenceTo.md) for how evidence can be added to a disturbance.

### Full Definitions

`call CrimeMergeEvidenceFrom((INTEGER)_TargetCrimeID, (INTEGER)_SourceCrimeID)`

### Example(s)

```
PROC
PROC_CharacterRegisterCrime_Success((CHARACTER)_Char,(STRING)_CrimeType,(INTEGER)_StoryActionID,(GUIDSTRING)_Evidence,(CHARACTER)_Victim,(INTEGER)_CrimeID)
AND
_CrimeType == "MySpecialUniqueCrime"
AND
DB_MySpecialUniqueCrimeID(_OriginalCrimeID)
THEN
CrimeMergeEvidenceFrom(_CrimeID,_OldCrimeID);
CharacterStopCrimeWithID(_Criminal,_CrimeID);

PROC
PROC_CharacterRegisterCrime_Success((CHARACTER)_Char,(STRING)_CrimeType,(INTEGER)_StoryActionID,(GUIDSTRING)_Evidence,(CHARACTER)_Victim,(INTEGER)_CrimeID)
AND
_CrimeType == "MySpecialUniqueCrime"
AND
NOT DB_MySpecialUniqueCrimeID(_CrimeID)
THEN
DB_MySpecialUniqueCrimeID(_CrimeID);
```

### See Also

- [CharacterRegisterCrime](../Queries/CharacterRegisterCrime.md)
- [CrimeAddEvidence](../Queries/CrimeAddEvidence.md)
- [CrimeAddItemEvidence](../Queries/CrimeAddItemEvidence.md)
- [CrimeTransferEvidenceTo](CrimeTransferEvidenceTo.md)
- [OnCrimeMergedWith](../Events/OnCrimeMergedWith.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeMergeEvidenceFrom)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeMergeEvidenceFrom)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeMergeEvidenceFrom)
