### Description

Drop all evidence for a particular crime/disturbance that’s in the inventory of the listed criminals, and set its ownership back to the original owner (before the player picked it up).

Parameters:

- `_CrimeID`: the disturbance/crime ID
- `_FallbackOwner`: if we can’t determine the original owner of the evidence, or it didn’t have one, give it this owner instead after dropping it.
- `_Criminal1` .. `_Criminal4`: the criminals from which to drop the evidence. Can be `NULL`

### Further Information

See [CrimeTransferEvidenceTo](CrimeTransferEvidenceTo.md) for how evidence can be added to a disturbance.

### Full Definitions

`call CrimeDropEvidenceFromCriminals((INTEGER)_CrimeID, (CHARACTER)_FallbackOwner, (CHARACTER)_Criminal1, (CHARACTER)_Criminal2, (CHARACTER)_Criminal3, (CHARACTER)_Criminal4)`

### Example(s)

```
IF
FlagSet(PlayerAgreedToDropEvidence_UUID, _Player, _ID)
AND
GetHandlingCrimeID((CHARACTER)_Interrogator,_CrimeID)
DB_DialogNPCs(_ID, _ConfrontingNPC, 1)
THEN
CrimeDropEvidenceFromCriminals(_CrimeID, _FallbackOwner, _Criminal1, _Criminal2, _Criminal3, _Criminal4);
```

### See Also

- [CrimeTransferEvidenceTo](CrimeTransferEvidenceTo.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeDropEvidenceFromCriminals)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeDropEvidenceFromCriminals)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeDropEvidenceFromCriminals)
