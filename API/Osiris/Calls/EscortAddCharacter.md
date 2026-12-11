### Description

Adds a character or a target to an escort group.

Parameters:

- `_Target` — The character to add to the group
- `_EscortGroup` — The name of the group

### Further Information

If the character is currently a member of an escort group, they will be removed from their current group and added to the specified `_EscortGroup`.

### Full Definitions

`call EscortAddCharacter((GUIDSTRING)_Target, (STRING)_EscortGroup)`

### Example(s)

```
PROC
PROC_Drider_InitEscortParty()
THEN
EscortAddCharacter(_Drider, "DriderEscort");
EscortSetLeader(_Drider, "DriderEscort");

IF
DB_Drider_PartOfEscort(_Char)
AND
NOT DB_Defeated(_Char)
THEN
EscortAddCharacter(_Char, "DriderEscort");
```

### See Also

- [EscortRemoveCharacter](EscortRemoveCharacter.md)
- [EscortRemoveAll](EscortRemoveAll.md)
- [EscortSetLeader](EscortSetLeader.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+EscortAddCharacter)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=EscortAddCharacter)
- [Source](https://docs.baldursgate3.game/index.php?title=EscortAddCharacter)
