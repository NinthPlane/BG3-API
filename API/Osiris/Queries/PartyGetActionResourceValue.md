### Description

A query used to check the amount of resources a player has of a particular skillset (Such as Warlock Spell Slots)

Parameters:

- `_Player` The character to check
- `_ResourceName` the string of the Resource name: Such as “SorceryPoint” or “WarlockSpellSlot”
- `_Amount` The amount of resources you have

### Full Definitions

`query PartyGetActionResourceValue((CHARACTER)_Player, (STRING)_ResourceName, [out](REAL)_Amount)`

### Example(s)

```
QRY
QRY_HasTadpoleJar((CHARACTER)_Player)
AND
PartyGetActionResourceValue(_Player, "TadpolePowerPoint", _Amount)
AND
_Amount >= 1.0
THEN
DB_NOOP(1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+PartyGetActionResourceValue)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=PartyGetActionResourceValue)
- [Source](https://docs.baldursgate3.game/index.php?title=PartyGetActionResourceValue)
