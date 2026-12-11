### Description

Transfers all story items in `_Character`**'**s inventory to `_ToCharacter`.

### Further Information

This is mainly used when dismissing companions.

### Full Definitions

`call TransferItemsToCharacter((CHARACTER)_Character, (CHARACTER)_ToCharacter)`

### Example(s)

```
PROC
PROC_GLO_PartyMembers_TransferStoryItems_Execute((CHARACTER)_Origin, (CHARACTER)_Dismisser, 0)
THEN
TransferItemsToCharacter(_Origin, _Dismisser);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TransferItemsToCharacter)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TransferItemsToCharacter)
- [Source](https://docs.baldursgate3.game/index.php?title=TransferItemsToCharacter)
