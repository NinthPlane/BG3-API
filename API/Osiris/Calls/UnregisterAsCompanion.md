### Description

Permanently remove `_Character` as a companion.

### Further Information

`UnregisterAsCompanion` will prevent characters from benefiting from long rests.

### Full Definitions

`call UnregisterAsCompanion((CHARACTER)_Character)`

### Example(s)

```
PROC
PROC_Origins_RemoveFromTeam((CHARACTER)_Companion, (STRING)_Reason)
THEN
UnregisterAsCompanion(_Companion);
```

### See Also

- [RegisterAsCompanion](RegisterAsCompanion.md)
- [ForceDismissCompanion](../Events/ForceDismissCompanion.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+UnregisterAsCompanion)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=UnregisterAsCompanion)
- [Source](https://docs.baldursgate3.game/index.php?title=UnregisterAsCompanion)
