### Description

Equally distribute `_Gold` value between everyone sharing magic pockets with `_Character`. Passing negative `_Gold` value removes gold, and it tries to divide the removed quantity equally as well if it can.

### Full Definitions

`call AddGoldToMagicPockets((GUIDSTRING)_Source, (INTEGER)_Amount)`

### Example(s)

```
IF
FlagSet(_Event_GetAllCommentatorMoney, _Player, _)
AND
GetGold(_Commentator, _Amount)
AND
IntegerSubtract(0, _Amount, _RemoveGold)
THEN
PROC_AddGoldToMagicPockets((CHARACTER)_Player, _Amount);
AddGold(_Commentator, _RemoveGold);
```

### See Also

- [PartyAddGold](PartyAddGold.md)
- [UserAddGold](UserAddGold.md)
- [GetGoldInMagicPockets](../Queries/GetGoldInMagicPockets.md)
- [RemoveGoldFromMagicPockets](RemoveGoldFromMagicPockets.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AddGoldToMagicPockets)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AddGoldToMagicPockets)
- [Source](https://docs.baldursgate3.game/index.php?title=AddGoldToMagicPockets)
