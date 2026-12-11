### Description

Transfers all evidence of a disturbance/crime held by a particular criminal to another character or container.

Parameters:

- `_CrimeID`: identifier of the disturbance/crime
- `_Criminal`: only the evidence in this `_Criminal`’s inventory will be transferred
- `_IncludingNearbyOnGround`: also transfer evidence within `TransferredEvidenceOnGroundRadius` meters from `_Criminal`. This value is defined in stats, and the default is 8 meters.
- `_Target`: the character/container in which the evidence should be placed.

### Further Information

Evidence can be added to a disturbance [when it gets registered](../Queries/CharacterRegisterCrime.md), [manually afterwards](../Queries/CrimeAddEvidence.md) (variant [specifically for stolen items](../Queries/CrimeAddItemEvidence.md)), through [manual evidence merging](CrimeMergeEvidenceFrom.md), or when [entire disturbances got merged](../Events/OnCrimeMergedWith.md).

### Full Definitions

`call CrimeTransferEvidenceTo((INTEGER)_CrimeID, (CHARACTER)_Criminal, (INTEGER)_IncludingNearbyOnGround, (GUIDSTRING)_Target)`

### Example(s)

```
IF
FlagSet((FLAG)_CRIME_ReturnGoodsToOwner, (CHARACTER)_Interrogator, _ID)
AND
GetHandlingCrimeID(_Interrogator,_CrimeID)
AND
DB_DialogPlayers(_ID,_Criminal,1)
AND
CrimeHasProperty(_CrimeID,(DISTURBANCEPROPERTY)_TransferEvidenceOnGround,_TransferEvidenceOnGround)
THEN
ClearFlag((FLAG)_CRIME_ReturnGoodsToOwner, _Interrogator, _ID);
CrimeTransferEvidenceTo(_CrimeID,(CHARACTER)_Criminal,_TransferEvidenceOnGround,_Interrogator);
```

### See Also

- [CharacterRegisterCrime](../Queries/CharacterRegisterCrime.md)
- [CrimeAddEvidence](../Queries/CrimeAddEvidence.md)
- [CrimeAddItemEvidence](../Queries/CrimeAddItemEvidence.md)
- [CrimeGetEvidence](../Queries/CrimeGetEvidence.md)
- [CrimeGetNumberOfEvidence](../Queries/CrimeGetNumberOfEvidence.md)
- [CrimeMergeEvidenceFrom](CrimeMergeEvidenceFrom.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeTransferEvidenceTo)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeTransferEvidenceTo)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeTransferEvidenceTo)
