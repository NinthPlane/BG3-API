### Description

A query used to check the amount of action resources you have available from a selection.

Parameters:

- `_Player` The character to check
- `_ResourceName` the string of the Resource name: Such as “SorceryPoint” or “WarlockSpellSlot”
- `_ResourceLevel` the level of the resource the character has (EG: For Warlock spell slots, a 5 indicates a 5th level)
- `_Amount` the amount of resources you have (EG 2.0 might indicate 2 spell slots)

### Full Definitions

`query GetActionResourceValuePersonal((CHARACTER)_Player, (STRING)_ResourceName, (INTEGER)_ResourceLevel, [out](REAL)_Amount)`

### Example(s)

```
QRY
QRY_HasWarlockSpellSlots((CHARACTER)_Player)
AND
GetActionResourceValuePersonal(_Player, "WarlockSpellSlot", 1, 2.0)
THEN
DB_NOOP(1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetActionResourceValuePersonal)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetActionResourceValuePersonal)
- [Source](https://docs.baldursgate3.game/index.php?title=GetActionResourceValuePersonal)
