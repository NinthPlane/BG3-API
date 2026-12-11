### Description

Queries the approval rating between `_RatingOwner` and the `_RatedCharacter` in `_Rating`.

Parameters:

- `_RatingOwner`: Typically the companion who offers the approval.
- `_RatedCharacter`: The character who is rated by the companion, typically the player.
- `_Rating`: The queried approval rating between the two characters.

### Full Definitions

`query GetApprovalRating((CHARACTER)_RatingOwner, (CHARACTER)_RatedCharacter, [out](INTEGER)_Rating)`

### Example(s)

```
IF
DB_InCamp((CHARACTER)_DrowCommander)
AND
DB_Avatars(_Avatar)
AND
GetApprovalRating((CHARACTER)_DrowCommander, _Avatar, _CurrentApproval)
AND
_CurrentApproval > 30
THEN
PROC_CampRelationshipDialog((CHARACTER)_DrowCommander, (DIALOGRESOURCE)_Minthara_InParty, (FLAG)_Minthara_IPRD_RomanceBegins, 0, 31);
PROC_Try_CampRelationshipDialog((CHARACTER)_DrowCommander, 1);
```

### See Also

- [ChangeApprovalRating](ChangeApprovalRating.md)
- [RemoveApprovalRating](RemoveApprovalRating.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetApprovalRating)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetApprovalRating)
- [Source](https://docs.baldursgate3.game/index.php?title=GetApprovalRating)
