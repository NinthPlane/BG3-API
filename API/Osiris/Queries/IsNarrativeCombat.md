### Description

Confirms if the `GUID` passed into it is a narrative combat.

### Further Information

- Normal combat and narrative combat are mostly the same in the engine, with the main exception being that narrative combat GUIDs are checked when generic events take place.
- As there should always be detailed tracking narrative combats, it should be very edge-case to require a query to confirm the combat id is classified as a narrative comabt.

### Full Definitions

`query IsNarrativeCombat((GUIDSTRING)_CombatGuid, [out](INTEGER)_Bool)`

### Example(s)

```
IF
DB_Is_InCombat(_Character, _ID)
AND
IsNarrativeCombat(_ID, 1)
THEN
DB_EXA_Example_NarrativeCombatCharacter(_ID, _Character);
```

### See Also

- [DestroyNarrativeCombat](../Calls/DestroyNarrativeCombat.md)
- [SetInNarrativeCombat](../Calls/SetInNarrativeCombat.md)
- [CreateNarrativeCombat](CreateNarrativeCombat.md)
- [IsInNarrativeCombat](IsInNarrativeCombat.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsNarrativeCombat)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsNarrativeCombat)
- [Source](https://docs.baldursgate3.game/index.php?title=IsNarrativeCombat)
