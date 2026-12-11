### Description

Thrown when an approval rating changed has been finished.

- `_RatingOwner`: Typically the companion who offers the approval.
- `_RatingEntity`: The character who is rated by the companion, typically the player.
- `_NewApproval`: The new total approval rating of `_RatingOwner`

### Full Definitions

`event ApprovalRatingChanged((CHARACTER)_RatingOwner, (CHARACTER)_RatedEntity, (INTEGER)_NewApproval)`

### Example(s)

```
IF
ApprovalRatingChanged((CHARACTER)_DrowCommander, _Avatar, _Approval)
AND
_Approval > 39
AND
DB_ORI_Dating(_Avatar, (CHARACTER)_DrowCommander)
AND
GetFlag((FLAG)_State_Partnered, _Avatar, 0)
THEN
SetFlag((FLAG)_State_PartneredWithMinthara, _Avatar);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ApprovalRatingChanged)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ApprovalRatingChanged)
- [Source](https://docs.baldursgate3.game/index.php?title=ApprovalRatingChanged)
