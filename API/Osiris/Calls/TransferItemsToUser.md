### Description

Transfers all story items in `_Character`**'**s inventory to another character controlled by the same user/player.

### Further Information

This is mainly used when dismissing companions.

### Full Definitions

`call TransferItemsToUser((CHARACTER)_Character)`

### Example(s)

```
PROC
PROC_GLO_PartyMembers_TransferStoryItems(_Origin,_, (INTEGER)_OnlyGoldAndPartyMembers)
AND
NOT DB_BlockStoryItemTransfer(_Origin)
AND
NOT DB_StoryItemsTransfered(1)
THEN
TransferItemsToUser(_Origin);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TransferItemsToUser)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TransferItemsToUser)
- [Source](https://docs.baldursgate3.game/index.php?title=TransferItemsToUser)
