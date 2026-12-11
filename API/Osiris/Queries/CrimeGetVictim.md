### Description

Return the victim of a crime.

Parameters:

- `_CrimeID`: the ID of the crime/disturbance
- `_CrimeVictim`: the victim of the crime. Can be `NULL`

### Further Information

The victim of the crime is the one that was specified by [CharacterRegisterCrime](CharacterRegisterCrime.md) or [CharacterRegisterCrimeWithPosition](CharacterRegisterCrimeWithPosition.md).

### Full Definitions

`query CrimeGetVictim((INTEGER)_CrimeID, [out](CHARACTER)_CrimeVictim)`

### Example(s)

```
IF
CrimeProcessingStarted((INTEGER)_CrimeID, 0)
AND
NOT DB_GlobalFlag(_ConflictedFlind_State_Gone)
AND
CrimeGetVictim(_CrimeID, _Zhent)
AND
DB_ZhentShipment_Agents(_Zhent)
THEN
PROC_CRIME_StopForAllCriminals(_CrimeID);
```

### See Also

- [CharacterRegisterCrime](CharacterRegisterCrime.md)
- [CharacterRegisterCrimeWithPosition](CharacterRegisterCrimeWithPosition.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeGetVictim)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeGetVictim)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeGetVictim)
