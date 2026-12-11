### Description

Removes the approval value shard between the `_RatingOwner` and the `_RatedCharacter`.

Parameters:

- `_RatingOwner`: Typically the companion who offers the approval.
- `_RatedCharacter`: The character who is rated by the companion, typically the player.
- `_Bool`: Returns whether it succeeded or not.

### Full Definitions

`query RemoveApprovalRating((CHARACTER)_RatingOwner, (CHARACTER)_RatedCharacter, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_Origins_CompanionLeavePermanently((CHARACTER)_Companion, (STRING)_Reason)
AND
DB_ApprovalRating(_Companion,_Avatar,_Approval)
AND
RemoveApprovalRating(_Companion,_Avatar,_)
THEN
NOT DB_ApprovalRating(_Companion,_Avatar,_Approval);
```

### See Also

- [ChangeApprovalRating](ChangeApprovalRating.md)
- [GetApprovalRating](GetApprovalRating.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RemoveApprovalRating)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RemoveApprovalRating)
- [Source](https://docs.baldursgate3.game/index.php?title=RemoveApprovalRating)
