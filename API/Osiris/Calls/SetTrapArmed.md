### Description

Set the `_Item` to Armed if `_Bool` is 1 or not Armed if `_Bool` is 0.

### Full Definitions

`call SetTrapArmed((ITEM)_Item, (INTEGER)_Bool)`

### Example(s)

```
IF
ObjectTimerFinished(_Item,"CRIME_TrapSummoned")
AND
NOT DB_CRIME_SummonedTrap((ITEM)_Item,1)
AND
Exists(_Item,1)
AND
IsDestroyed((ITEM)_Item,0)
AND
GetPosition(_Item,_X,_Y,_Z)
AND
GetOwner(_Item,_Caster)
AND
DB_PartyMembers(_Caster)
AND
CrimeGetNewID(_CrimeID)
THEN
SetCanInteract((ITEM)_Item,0);
SetTrapArmed(_Item,1);
SetTrapDiscovered(_Item,0);
```

### See Also

- [IsTrapArmed](../Queries/IsTrapArmed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetTrapArmed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetTrapArmed)
- [Source](https://docs.baldursgate3.game/index.php?title=SetTrapArmed)
