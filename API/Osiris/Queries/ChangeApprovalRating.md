### Description

Changes the approval value of the `_RatingOwner` (Typically a companion) towards the `_RatedCharacter` by `_Delta`.

Parameters

- `_RatingOwner`: Typically the companion who offers the approval.
- `_RatedCharacter`: The character who is rated by the companion, typically the player.
- `_Type`: The scope of the change.
- `_Delta`: The quantity of the approval change.
- `_Bool`: Returns whether it succeeded or not.

### Further Information

- `_Type`:
  - Global: 0 - The change is always applied
  - Local: 1 - The change is applied within a certain radius
  - Private: 2 - The change is applied only if Companion and Avatar are in the same dialogue.

### Full Definitions

`query ChangeApprovalRating((CHARACTER)_RatingOwner, (CHARACTER)_RatedCharacter, (INTEGER)_Type, (INTEGER)_Delta, [out](INTEGER)_Bool)`

### Example(s)

```
IF
FlagSet(_Gale_State_TaraKiller, _Player, _)
AND
DB_Avatars((CHARACTER)_Player)
AND
ChangeApprovalRating((CHARACTER)_Player_Gale, _Player, 1, -20, _)
THEN
DB_NOOP(1);
```

### See Also

- [RemoveApprovalRating](RemoveApprovalRating.md)
- [GetApprovalRating](GetApprovalRating.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ChangeApprovalRating)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ChangeApprovalRating)
- [Source](https://docs.baldursgate3.game/index.php?title=ChangeApprovalRating)
