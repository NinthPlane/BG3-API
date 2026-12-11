### Description

Checks whether `_StringA` contains `_StringB` as a substring.

e.g. `_StringB` “fox“ is a substring of `_StringA` “the quick brown fox”.

### Full Definitions

`query IsSubstring((STRING)_StringA, (STRING)_StringB, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_UnequipVanitySlots((CHARACTER)_Character)
AND
DB_EquippedItemSlots(_Slot)
AND
IsSubstring(_Slot, "Vanity", 1)
AND
GetEquippedItem(_Character, _Slot, _Item)
THEN
Unequip(_Character, _Item);
```

### See Also

- [Substring](Substring.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsSubstring)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsSubstring)
- [Source](https://docs.baldursgate3.game/index.php?title=IsSubstring)
