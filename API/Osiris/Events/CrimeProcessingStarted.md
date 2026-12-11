### Description

Sent in the frame after [CharacterRegisterCrime](../Queries/CharacterRegisterCrime.md), indicates whether someone immediately noticed it or not.

Parameters:

- `_CrimeID`: the disturbance/crime’s ID
- `_ActedOnImmediately`: `1` if an NPC noticed the disturbance immediately and is starting a confrontation, `0` if otherwise (could still have been heard and e.g. someone could have started investigating)

### Further Information

If no one reacts immediately, no one heard it, it’s not a continuous disturbance, and it does not create a crime scene, then the disturbance will be removed by [OnCrimeRemoved](OnCrimeRemoved.md).

### Full Definitions

`event CrimeProcessingStarted((INTEGER)_CrimeID, (INTEGER)_ActedOnImmediately)`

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

- [CharacterRegisterCrime](../Queries/CharacterRegisterCrime.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeProcessingStarted)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeProcessingStarted)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeProcessingStarted)
