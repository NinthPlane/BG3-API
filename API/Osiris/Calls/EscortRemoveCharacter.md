### Description

Removes the character or target from an escort group, if assigned to any.

Parameters:

- `_Target` — The character to set as leader of the group

### Further Information

If the target is not part of a group, has no effect.

### Full Definitions

`call EscortRemoveCharacter((GUIDSTRING)_Target)`

### Example(s)

```
PROC
PROC_Drider_RemoveFromEscortBehaviour((CHARACTER)_Char)
THEN
EscortRemoveCharacter(_Char);
```

### See Also

- [EscortRemoveAll](EscortRemoveAll.md)
- [EscortAddCharacter](EscortAddCharacter.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+EscortRemoveCharacter)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=EscortRemoveCharacter)
- [Source](https://docs.baldursgate3.game/index.php?title=EscortRemoveCharacter)
