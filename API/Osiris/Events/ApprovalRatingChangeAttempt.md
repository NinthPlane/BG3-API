### Description

Thrown when an approval rating change is attempted but has yet to complete.

- `_RatingOwner`: Typically the companion who offers the approval.
- `_RatingEntity`: The character who is rated by the companion, typically the player.
- `_AttemptedApprovalChange`: The attempted delta approval change for `_RatingOwner`.
- `_ClampedApprovalChange`: The old approval rating of `_RatingOwner`.
- `_NewApproval`: The new total approval rating of `_RatingOwner`

### Further Information

See [ApprovalRatingChanged](ApprovalRatingChanged.md) for when the approval change is completed.

### Full Definitions

`event ApprovalRatingChangeAttempt((CHARACTER)_RatingOwner, (CHARACTER)_RatedEntity, (INTEGER)_AttemptedApprovalChange, (INTEGER)_ClampedApprovalChange, (INTEGER)_NewApproval)`

### Example(s)

```
IF
ApprovalRatingChangeAttempt(_Character, (CHARACTER)_DarkUrge, _, _, _)
AND
DB_ORI_DarkUrge((CHARACTER)_DarkUrge)
AND
NOT DB_ORI_DarkUrge_FavouriteExcluded(_Character)
AND
NOT DB_ORI_DarkUrge_FavouriteCharacter(_)
AND
DB_PartOfTheTeam(_Character)
THEN
DB_ORI_DarkUrge_FavouriteCharacter(_Character);
```

### See Also

- [ApprovalRatingChanged](ApprovalRatingChanged.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ApprovalRatingChangeAttempt)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ApprovalRatingChangeAttempt)
- [Source](https://docs.baldursgate3.game/index.php?title=ApprovalRatingChangeAttempt)
